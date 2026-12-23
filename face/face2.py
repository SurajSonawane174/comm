import os
import shutil
import cv2
import numpy as np
from insightface.app import FaceAnalysis
from sklearn.cluster import AgglomerativeClustering

def organize_photos_merged(source_dir, output_dir, similarity_threshold=0.38, blur_threshold=100.0, min_size=80, min_confidence=0.65):
    valid_extensions = ('.jpg', '.jpeg', '.png', '.webp')
    
    print("Step 1: Initializing InsightFace Engine...")
    app = FaceAnalysis(name='buffalo_l', providers=['CPUExecutionProvider'])
    app.prepare(ctx_id=0, det_size=(640, 640))

    image_paths = []
    face_embeddings = []
    face_crops = []

    print("\nStep 2: Extracting and applying strict quality filters...")
    
    for file_name in os.listdir(source_dir):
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
                    # FILTER 1: Confidence Score
                    # If the AI is not confident it's a real face, drop it.
                    if face.det_score < min_confidence:
                        print(f"  [Rejected] {file_name}: Low confidence ({face.det_score:.2f})")
                        continue

                    # Get face dimensions
                    x1, y1, x2, y2 = map(int, face.bbox)
                    box_w, box_h = x2 - x1, y2 - y1

                    # FILTER 2: Face Size
                    # If the face is tiny (e.g. someone in the far background), drop it.
                    if box_w < min_size or box_h < min_size:
                        print(f"  [Rejected] {file_name}: Face too small ({box_w}x{box_h} px)")
                        continue
                    
                    # Extract bounding box with 25% padding
                    pad_x, pad_y = int(box_w * 0.25), int(box_h * 0.25)
                    crop_y1 = max(0, y1 - pad_y)
                    crop_y2 = min(img_h, y2 + pad_y)
                    crop_x1 = max(0, x1 - pad_x)
                    crop_x2 = min(img_w, x2 + pad_x)
                    
                    cropped_face = img[crop_y1:crop_y2, crop_x1:crop_x2]
                    
                    if cropped_face.size == 0:
                        continue

                    # FILTER 3: Blur Detection
                    # Convert to grayscale and measure edge sharpness
                    gray_crop = cv2.cvtColor(cropped_face, cv2.COLOR_BGR2GRAY)
                    sharpness_score = cv2.Laplacian(gray_crop, cv2.CV_64F).var()
                    
                    if sharpness_score < blur_threshold:
                        print(f"  [Rejected] {file_name}: Blurry face (Score: {sharpness_score:.1f})")
                        continue 
                    
                    # If it passes all 3 filters, keep it!
                    embedding = face.embedding
                    norm_embedding = embedding / np.linalg.norm(embedding)
                    
                    face_embeddings.append(norm_embedding)
                    image_paths.append(file_path)
                    face_crops.append(cropped_face)

            except Exception as e:
                print(f"Error reading {file_name}: {e}")

    if not face_embeddings:
        print("\nNo high-quality faces found in directory after filtering.")
        return

    face_embeddings = np.array(face_embeddings)
    print(f"\nStep 2 Complete: Kept {len(face_embeddings)} high-quality, sharp faces.")

    print("\nStep 3: Clustering identities...")
    
    dist_threshold = 1.0 - similarity_threshold
    
    clustering_model = AgglomerativeClustering(
        n_clusters=None,
        distance_threshold=dist_threshold,
        metric='cosine',
        linkage='average'
    )
    
    labels = clustering_model.fit_predict(face_embeddings)
    unique_labels = set(labels)

    print(f"Success! Merged into {len(unique_labels)} unique individual(s).")

    print("\nStep 4: Building organized directories...")
    
    preview_saved = set()

    for image_path, face_crop, label in zip(image_paths, face_crops, labels):
        person_folder = os.path.join(output_dir, f"Person_{label + 1}")
        photos_folder = os.path.join(person_folder, "all_photos")
        
        os.makedirs(photos_folder, exist_ok=True)
        
        if label not in preview_saved:
            preview_filename = os.path.join(person_folder, "00_WHO_IS_THIS.jpg")
            cv2.imwrite(preview_filename, face_crop)
            preview_saved.add(label)
            
        dest_file = os.path.join(photos_folder, os.path.basename(image_path))
        if not os.path.exists(dest_file):
            shutil.copy(image_path, photos_folder)

    print(f"\nDone! Organized folder at: {output_dir}")

if __name__ == "__main__":
    # SOURCE_FOLDER = "/Users/suraj/SURAJ/PROJECTS/aarambh/aarambh-frontend/public/images"
    SOURCE_FOLDER = "/Users/suraj/SURAJ/PROJECTS/aarambh/face/Allen Farewell"

    OUTPUT_FOLDER = "./allen/organized_photos_insight"
    
    organize_photos_merged(SOURCE_FOLDER, OUTPUT_FOLDER)