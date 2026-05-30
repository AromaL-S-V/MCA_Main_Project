import os
import joblib
import numpy as np
from tensorflow.keras.models import load_model
from PIL import Image

# -----------------------------
# Load models (once at startup)
# -----------------------------

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))

TEXT_MODEL_PATH = os.path.join(BASE_DIR, "ai_models", "text", "text_model.pkl")
IMAGE_MODEL_PATH = os.path.join(BASE_DIR, "ai_models", "image", "image_model.h5")
EMOTION_MODEL_PATH = os.path.join(BASE_DIR, "ai_models", "emotion", "emotion_model.h5")

text_model = joblib.load(TEXT_MODEL_PATH)
image_model = load_model(IMAGE_MODEL_PATH)
emotion_model = load_model(EMOTION_MODEL_PATH)

print("✅ All AI models loaded successfully")


# -----------------------------
# TEXT PREDICTION
# -----------------------------
def analyze_text(text):
    probability = text_model.predict_proba([text])[0][1]
    return float(round(probability, 2))


# -----------------------------
# IMAGE VIOLENCE PREDICTION
# -----------------------------
# -----------------------------
# IMAGE VIOLENCE PREDICTION (Improved Sensitivity)
# -----------------------------
def analyze_image(image_path):
    try:
        img = Image.open(image_path).convert("RGB").resize((128, 128))
        img = np.array(img).astype("float32") / 255.0
        img = np.expand_dims(img, axis=0)

        prediction = image_model.predict(img, verbose=0)

        print("RAW IMAGE PREDICTION:", prediction)

        # Binary sigmoid output
        violence_probability = float(prediction[0][0])

        # -----------------------------
        # Sensitivity Calibration
        # -----------------------------
        # If model is too conservative, slightly amplify mid-range scores
        if violence_probability < 0.6:
            violence_probability *= 1.5

        # Ensure valid probability range
        violence_probability = max(0.0, min(violence_probability, 1.0))

        return float(round(violence_probability, 2))

    except Exception as e:
        print("IMAGE AI ERROR:", e)
        return 0.0


# -----------------------------
# FACIAL EMOTION PREDICTION
# -----------------------------
def analyze_emotion(image_path):
    try:
        img = Image.open(image_path).convert("L").resize((48, 48))
        img = np.array(img) / 255.0
        img = np.expand_dims(img, axis=-1)
        img = np.expand_dims(img, axis=0)

        predictions = emotion_model.predict(img)[0]
        confidence = np.max(predictions)

        return float(round(confidence, 2))

    except Exception as e:
        print("EMOTION AI ERROR:", e)
        return 0.0


import cv2

# -----------------------------
# VIDEO VIOLENCE PREDICTION
# -----------------------------
def analyze_video(video_path, frame_interval=30):
    try:
        cap = cv2.VideoCapture(video_path)

        frame_scores = []
        frame_count = 0

        while True:
            ret, frame = cap.read()
            if not ret:
                break

            # Process every Nth frame (reduce computation)
            if frame_count % frame_interval == 0:
                frame_resized = cv2.resize(frame, (128, 128))
                frame_normalized = frame_resized / 255.0
                frame_input = np.expand_dims(frame_normalized, axis=0)

                prediction = image_model.predict(frame_input, verbose=0)
                score = float(prediction[0][0])

                frame_scores.append(score)

            frame_count += 1

        cap.release()

        if len(frame_scores) == 0:
            return 0.0

        video_score = sum(frame_scores) / len(frame_scores)

        return round(video_score, 2)

    except Exception as e:
        print("VIDEO AI ERROR:", e)
        return 0.0
# -----------------------------
# FINAL CREDIBILITY SCORE
# -----------------------------
def calculate_credibility(text_score, image_score, emotion_score, video_score=None):

    total_score = 0.0
    total_weight = 0.0

    if text_score is not None:
        total_score += text_score * 0.4
        total_weight += 0.4

    if image_score is not None:
        total_score += image_score * 0.25
        total_weight += 0.25

    if emotion_score is not None:
        total_score += emotion_score * 0.15
        total_weight += 0.15

    if video_score is not None:
        total_score += video_score * 0.2
        total_weight += 0.2

    if total_weight == 0:
        return 0.0

    return round(total_score / total_weight, 2)