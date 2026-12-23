import os
import shutil
import cv2
import numpy as np
from insightface.app import FaceAnalysis

# =========================================================================
# TUNABLE SETTINGS
# =========================================================================
MIN_DET_SCORE = 0.65          # InsightFace's own confidence that this is a real, clear face.
                               # Raise this (e.g. 0.75) if you still get junk faces.
MIN_FACE_SIZE = 60             # Minimum width/height (px) of the detected face box.
                               # Small = far away / background person / low detail -> unreliable embedding.
MAX_YAW_ANGLE = 45              # Degrees. Faces turned further than this (near-profile) give noisy embeddings.
BLUR_THRESHOLD = 60.0           # Laplacian variance. Lower = blurrier. Tune with the diagnostic step below.

SIMILARITY_THRESHOLD = 0.42     # Cosine SIMILARITY (not distance) between two individual faces.
                                 # If two faces score >= this, they're linked as "same person".
                                 # Links are TRANSITIVE: if A~B and B~C, then A, B, and C all
                                 # end up in the same group even if A and C alone wouldn't match.
                                 # This is what fixes "same person split into two folders" -
                                 # you just need ONE good bridging photo connecting the two looks.
                                 #
                                 # Too many different people merging into one folder -> raise this (e.g. 0.48-0.55)
                                 # Same person still splitting into two folders   -> lower this (e.g. 0.35-0.40)

MIN_CLUSTER_SIZE = 2                # Groups smaller than this get dumped in "Unsorted" instead of Person_N.
# =========================================================================


def variance_of_laplacian(gray_image):
    """Higher value = sharper image. Near 0 = flat/blurry."""
    return cv2.Laplacian(gray_image, cv2.CV_64F).var()


def passes_quality_checks(face, cropped_face, img_w, img_h):
    """Returns (bool, reason) - reason is for debugging/logging."""
    x1, y1, x2, y2 = map(int, face.bbox)
    box_w, box_h = x2 - x1, y2 - y1

    # 1. Detection confidence
    if face.det_score < MIN_DET_SCORE:
        return False, f"low det_score={face.det_score:.2f}"

    # 2. Face too small (far away / background person)
    if box_w < MIN_FACE_SIZE or box_h < MIN_FACE_SIZE:
        return False, f"too small ({box_w}x{box_h})"

    # 3. Face cut off at the frame edge (out-of-frame)
    edge_margin = 2
    if x1 <= edge_margin or y1 <= edge_margin or x2 >= img_w - edge_margin or y2 >= img_h - edge_margin:
        return False, "cropped at frame edge"

    # 4. Extreme angle (near side-profile) - embeddings get unreliable here
    if hasattr(face, "pose") and face.pose is not None:
        yaw = abs(face.pose[0])
        if yaw > MAX_YAW_ANGLE:
            return False, f"extreme angle (yaw={yaw:.0f})"

    # 5. Blur check on the actual cropped face (not whole image)
    if cropped_face.size == 0:
        return False, "empty crop"
    gray = cv2.cvtColor(cropped_face, cv2.COLOR_BGR2GRAY)
    sharpness = variance_of_laplacian(gray)
    if sharpness < BLUR_THRESHOLD:
        return False, f"blurry (sharpness={sharpness:.1f})"

    return True, "ok"


def cluster_faces_by_graph(embeddings, threshold):
    """
    Graph-based clustering: treat every face as a node. Draw an edge between
    two faces if their cosine similarity >= threshold. Then group faces into
    connected components (Union-Find).

    Why this fixes "same person split into two folders":
    Agglomerative/centroid approaches compare AVERAGES, which can wash out a
    real match. Here, a single strong pairwise match between two photos is
    enough to weld two groups together, and that link propagates transitively
    - if photo B matches both A (frontal) and C (angled), then A/B/C all end
    up in one group even though A and C alone might not have matched.
    """
    n = len(embeddings)
    # embeddings are already L2-normalized, so dot product == cosine similarity
    sim_matrix = embeddings @ embeddings.T

    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a, b):
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb

    for i in range(n):
        matches = np.where(sim_matrix[i, i + 1:] >= threshold)[0]
        for offset in matches:
            union(i, i + 1 + int(offset))

    roots = [find(i) for i in range(n)]
    final_ids = {old: new for new, old in enumerate(sorted(set(roots)))}
    return [final_ids[r] for r in roots]


def organize_photos_merged(source_dir, output_dir):
    valid_extensions = ('.jpg', '.jpeg', '.png', '.webp')

    print("Step 1: Initializing InsightFace Engine...")
    app = FaceAnalysis(name='buffalo_l', providers=['CPUExecutionProvider'])
    app.prepare(ctx_id=0, det_size=(640, 640))

    image_paths = []
    face_embeddings = []
    face_crops = []
    face_quality_scores = []  # sharpness * det_score, used to pick the best preview photo

    print("\nStep 2: Extracting face embeddings (with quality filtering)...")

    skipped_count = 0
    kept_count = 0

    for file_name in sorted(os.listdir(source_dir)):
        if file_name.lower().endswith(valid_extensions):
            file_path = os.path.join(source_dir, file_name)

            try:
                img = cv2.imread(file_path)
                if img is None:
                    continue

                faces = app.get(img)
                if not faces:
                    continue

                img_h, img_w, _ = img.shape

                for face in faces:
                    x1, y1, x2, y2 = map(int, face.bbox)
                    box_w, box_h = x2 - x1, y2 - y1
                    pad_x, pad_y = int(box_w * 0.25), int(box_h * 0.25)

                    crop_y1 = max(0, y1 - pad_y)
                    crop_y2 = min(img_h, y2 + pad_y)
                    crop_x1 = max(0, x1 - pad_x)
                    crop_x2 = min(img_w, x2 + pad_x)

                    cropped_face = img[crop_y1:crop_y2, crop_x1:crop_x2]

                    ok, reason = passes_quality_checks(face, cropped_face, img_w, img_h)
                    if not ok:
                        skipped_count += 1
                        # Uncomment to debug why faces get skipped:
                        # print(f"  Skipped face in {file_name}: {reason}")
                        continue

                    embedding = face.embedding
                    norm_embedding = embedding / np.linalg.norm(embedding)

                    gray = cv2.cvtColor(cropped_face, cv2.COLOR_BGR2GRAY)
                    sharpness = variance_of_laplacian(gray)
                    quality_score = sharpness * face.det_score

                    face_embeddings.append(norm_embedding)
                    image_paths.append(file_path)
                    face_crops.append(cropped_face)
                    face_quality_scores.append(quality_score)
                    kept_count += 1

            except Exception as e:
                print(f"Error reading {file_name}: {e}")

    print(f"\nKept {kept_count} good-quality faces, skipped {skipped_count} (blurry/small/angled/low-confidence).")

    if not face_embeddings:
        print("\nNo qualifying faces detected in directory. Try lowering the quality thresholds at the top of the script.")
        return

    face_embeddings = np.array(face_embeddings)

    print("\nStep 3: Clustering faces (graph-based, transitive matching)...")
    labels = cluster_faces_by_graph(face_embeddings, SIMILARITY_THRESHOLD)
    unique_labels = set(labels)
    print(f"  -> {len(unique_labels)} unique individual(s).")

    print("\nStep 4: Building organized directories...")

    # Pick the sharpest, most confident face as the preview for each person
    best_preview = {}  # label -> (quality_score, crop)
    for crop, label, score in zip(face_crops, labels, face_quality_scores):
        if label not in best_preview or score > best_preview[label][0]:
            best_preview[label] = (score, crop)

    # Count faces per cluster to decide Person_N vs Unsorted
    from collections import Counter
    cluster_sizes = Counter(labels)

    for image_path, label in zip(image_paths, labels):
        if cluster_sizes[label] < MIN_CLUSTER_SIZE:
            person_folder = os.path.join(output_dir, "Unsorted_SingleAppearance")
        else:
            person_folder = os.path.join(output_dir, f"Person_{label + 1}")

        photos_folder = os.path.join(person_folder, "all_photos")
        os.makedirs(photos_folder, exist_ok=True)

        preview_filename = os.path.join(person_folder, "00_WHO_IS_THIS.jpg")
        if not os.path.exists(preview_filename) and label in best_preview:
            cv2.imwrite(preview_filename, best_preview[label][1])

        dest_file = os.path.join(photos_folder, os.path.basename(image_path))
        if not os.path.exists(dest_file):
            shutil.copy(image_path, photos_folder)

    print(f"\nDone! Organized folder at: {output_dir}")


if __name__ == "__main__":
    # SOURCE_FOLDER = "/Users/suraj/SURAJ/PROJECTS/aarambh/aarambh-frontend/public/images"
    SOURCE_FOLDER = "/Users/suraj/SURAJ/PROJECTS/aarambh/face/Allen Farewell"
    
    OUTPUT_FOLDER = "./allen claude/organized_photos_insight"

    organize_photos_merged(SOURCE_FOLDER, OUTPUT_FOLDER)