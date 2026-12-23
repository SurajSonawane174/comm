import os
import shutil
import cv2
import numpy as np
from insightface.app import FaceAnalysis
from sklearn.cluster import AgglomerativeClustering

def organize_photos_merged(source_dir, output_dir, similarity_threshold=0.38):
    valid_extensions = ('.jpg', '.jpeg', '.png', '.webp')
    
    print("Step 1: Initializing InsightFace Engine...")
    app = FaceAnalysis(name='buffalo_l', providers=['CPUExecutionProvider'])
    app.prepare(ctx_id=0, det_size=(640, 640))

    image_paths = []
    face_embeddings = []
    face_crops = []

    print("\nStep 2: Extracting face embeddings...")
    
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
                    # L2-normalize the vector
                    embedding = face.embedding
                    norm_embedding = embedding / np.linalg.norm(embedding)
                    
                    # Extract bounding box with 25% padding
                    x1, y1, x2, y2 = map(int, face.bbox)
                    box_w, box_h = x2 - x1, y2 - y1
                    pad_x, pad_y = int(box_w * 0.25), int(box_h * 0.25)
                    
                    crop_y1 = max(0, y1 - pad_y)
                    crop_y2 = min(img_h, y2 + pad_y)
                    crop_x1 = max(0, x1 - pad_x)
                    crop_x2 = min(img_w, x2 + pad_x)
                    
                    cropped_face = img[crop_y1:crop_y2, crop_x1:crop_x2]
                    
                    face_embeddings.append(norm_embedding)
                    image_paths.append(file_path)
                    face_crops.append(cropped_face)

            except Exception as e:
                print(f"Error reading {file_name}: {e}")

    if not face_embeddings:
        print("\nNo faces detected in directory.")
        return

    face_embeddings = np.array(face_embeddings)
    print(f"\nExtracted {len(face_embeddings)} total face signatures.")

    print("\nStep 3: Clustering with lower threshold to merge same people...")
    
    # Lower similarity_threshold = higher distance_threshold
    # This aggressively merges photos of the same person together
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
        
        # Save face preview once per person
        if label not in preview_saved:
            preview_filename = os.path.join(person_folder, "00_WHO_IS_THIS.jpg")
            cv2.imwrite(preview_filename, face_crop)
            preview_saved.add(label)
            
        # Copy full image to all_photos
        dest_file = os.path.join(photos_folder, os.path.basename(image_path))
        if not os.path.exists(dest_file):
            shutil.copy(image_path, photos_folder)

    print(f"\nDone! Organized folder at: {output_dir}")

if __name__ == "__main__":
    # SOURCE_FOLDER = "/Users/suraj/SURAJ/PROJECTS/aarambh/aarambh-frontend/public/images"
    OUTPUT_FOLDER = "./anna face/organized_photos_insight"
    SOURCE_FOLDER = "/Users/suraj/SURAJ/PROJECTS/aarambh/face/papa"
    
    # CHANGED: Lowered from 0.55 to 0.38 to fix splitting issues!
    organize_photos_merged(SOURCE_FOLDER, OUTPUT_FOLDER, similarity_threshold=0.38)