import os
import pandas as pd
from deepface import DeepFace
from transformers import pipeline
from PIL import Image

class SmartGallery:
    def __init__(self, known_faces_db_path):
        self.known_faces_db = known_faces_db_path
        self.gallery_data = [] # This will act as our database
        
        # Initialize the AI model for Event Categorization
        print("Loading Event Classification AI...")
        self.event_classifier = pipeline("zero-shot-image-classification", model="openai/clip-vit-base-patch32")
        self.event_labels = ["engagement", "wedding", "birthday", "casual", "candid", "other"]

    def process_image_folder(self, folder_path):
        """Processes all images in a folder to extract faces, emotions, and events."""
        print(f"Scanning folder: {folder_path}...")
        
        for filename in os.listdir(folder_path):
            if not filename.lower().endswith(('.png', '.jpg', '.jpeg')):
                continue
                
            img_path = os.path.join(folder_path, filename)
            image_info = {
                "file_path": img_path,
                "people": [],
                "emotions": [],
                "event_type": "unknown"
            }

            try:
                # 1. FACE & EMOTION RECOGNITION
                # Analyze emotions for all faces found in the image
                analysis = DeepFace.analyze(img_path, actions=['emotion'], enforce_detection=False)
                
                # DeepFace.analyze returns a list if multiple faces are found
                if not isinstance(analysis, list):
                    analysis = [analysis]
                    
                for face in analysis:
                    dominant_emotion = face['dominant_emotion']
                    image_info["emotions"].append(dominant_emotion)

                # Find identities (Who is in the photo?)
                # This compares faces in the image against your 'known_faces' folder
                matches = DeepFace.find(img_path, db_path=self.known_faces_db, enforce_detection=False, silent=True)
                for match_df in matches:
                    if not match_df.empty:
                        # Extract the name from the matched file path (e.g., 'known_faces/john.jpg' -> 'john')
                        matched_file = match_df.iloc[0]['identity']
                        person_name = os.path.basename(matched_file).split('.')[0]
                        image_info["people"].append(person_name)
                    else:
                        image_info["people"].append("Unknown Person")

                # Remove duplicate names if the same person is detected twice
                image_info["people"] = list(set(image_info["people"]))

                # 2. EVENT CATEGORIZATION
                # Classify the scene (Wedding, Birthday, etc.)
                img = Image.open(img_path)
                predictions = self.event_classifier(img, candidate_labels=self.event_labels)
                # Get the highest scored event category
                image_info["event_type"] = predictions[0]['label']

                # Save to our database
                self.gallery_data.append(image_info)
                print(f"Processed {filename}: {image_info['people']} | {image_info['event_type']}")

            except Exception as e:
                print(f"Could not process {filename}: {e}")

        # Convert to a Pandas DataFrame for easy filtering
        self.db = pd.DataFrame(self.gallery_data)
        print("\nProcessing Complete!")

    # --- FILTERING FUNCTIONS ---

def filter_gallery(self, must_include_people=None, event_type=None, emotion=None):
        """
        Filters the images based on user selection.
        """
        if self.db.empty:
            return "Gallery is empty. Process images first."

        filtered_df = self.db.copy()

        # Filter by people
        if must_include_people:
            required_set = set(must_include_people)
            filtered_df = filtered_df[filtered_df['people'].apply(lambda x: required_set.issubset(set(x)))]
            if filtered_df.empty: return [] # Stop if empty

        # Filter by Event
        if event_type:
            filtered_df = filtered_df[filtered_df['event_type'] == event_type]
            if filtered_df.empty: return [] # Stop if empty

        # Filter by Emotion
        if emotion:
            filtered_df = filtered_df[filtered_df['emotions'].apply(lambda x: emotion in x)]
            if filtered_df.empty: return [] # Stop if empty

        return filtered_df['file_path'].tolist()

# ==========================================
# HOW TO USE THIS IN YOUR PROJECT
# ==========================================
if __name__ == "__main__":
    # 1. Setup paths
    # Create a folder called 'my_database' and put 1 clear photo of each person you want to track
    # Create a folder called 'raw_photos' and put all the photos you want to scan inside
    
    gallery = SmartGallery(known_faces_db_path="my_database")
    
    # 2. Scan and categorize everything
    gallery.process_image_folder("raw_photos")
    
    # 3. Test your filters!
    
    print("\n--- TEST: Give me all 'Wedding' photos ---")
    wedding_pics = gallery.filter_gallery(event_type="wedding")
    print(wedding_pics)

    print("\n--- TEST: Photos where BOTH 'login_user' and 'sarah' are present ---")
    # This fulfills your rule: "these people must be there, others are allowed"
    group_pics = gallery.filter_gallery(must_include_people=["login_user", "sarah"])
    print(group_pics)
    
    print("\n--- TEST: Candid photos where someone is 'happy' ---")
    happy_candids = gallery.filter_gallery(event_type="candid", emotion="happy")
    print(happy_candids)