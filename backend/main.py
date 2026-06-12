from fastapi import FastAPI
from pydantic import BaseModel
import numpy as np
import cv2
import base64
import tensorflow as tf
from fastapi.middleware.cors import CORSMiddleware

# ======================
# FASTAPI SETUP
# ======================
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ======================
# LOAD MODEL
# ======================
model = tf.keras.models.load_model(
    "model/emotion_model.keras",
    compile=False
)

categories = ["angry", "disgust", "fear", "happy", "neutral", "sad", "surprise"]

IMG_SIZE = 48

# ======================
# FACE DETECTOR (HAAR CASCADE)
# ======================
face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)

# ======================
# REQUEST BODY
# ======================
class ImageData(BaseModel):
    image: str

# ======================
# FACE CROPPING FUNCTION
# ======================
def crop_face(image):
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    faces = face_cascade.detectMultiScale(
        gray,
        scaleFactor=1.1,
        minNeighbors=5,
        minSize=(48, 48)
    )

    if len(faces) == 0:
        return image  # fallback if no face found

    # take largest face (better than first face)
    faces = sorted(faces, key=lambda f: f[2] * f[3], reverse=True)
    x, y, w, h = faces[0]

    return image[y:y+h, x:x+w]

# ======================
# BASE64 TO IMAGE + PREPROCESS
# ======================
def preprocess(image_base64):
    # decode base64
    img_data = base64.b64decode(image_base64.split(",")[1])
    np_arr = np.frombuffer(img_data, np.uint8)

    # convert to OpenCV image
    img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

    # STEP 1: crop face
    face = crop_face(img)

    # STEP 2: convert to grayscale
    gray = cv2.cvtColor(face, cv2.COLOR_BGR2GRAY)

    # STEP 3: resize for CNN
    gray = cv2.resize(gray, (IMG_SIZE, IMG_SIZE))

    # STEP 4: normalize
    gray = gray.astype("float32") / 255.0

    # STEP 5: reshape for model (1, 48, 48, 1)
    gray = np.expand_dims(gray, axis=-1)
    gray = np.expand_dims(gray, axis=0)

    return gray

# ======================
# PREDICT ENDPOINT
# ======================
@app.post("/predict")
def predict(data: ImageData):
    try:
        img = preprocess(data.image)

        pred = model.predict(img, verbose=0)

        emotion = categories[np.argmax(pred)]
        confidence = float(np.max(pred))

        return {
            "emotion": emotion,
            "confidence": confidence
        }

    except Exception as e:
        return {
            "error": str(e),
            "emotion": "error"
        }