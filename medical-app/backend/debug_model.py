import os
import sys
import io

# Fix encoding
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import tensorflow as tf
import numpy as np
from PIL import Image

print(f"TensorFlow Version: {tf.__version__}")

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "model")
RISK_MODEL_PATH = os.path.join(MODEL_DIR, "risk_model.keras")
SUBTYPE_MODEL_PATH = os.path.join(MODEL_DIR, "subtype_model.keras")

print(f"Attempting to load: {RISK_MODEL_PATH}")

try:
    model = tf.keras.models.load_model(RISK_MODEL_PATH, compile=False)
    print("SUCCESS: Risk Model loaded")
    
    print(f"Attempting to load: {SUBTYPE_MODEL_PATH}")
    subtype_model = tf.keras.models.load_model(SUBTYPE_MODEL_PATH, compile=False)
    print("SUCCESS: Subtype Model loaded")
    
except Exception as e:
    print(f"ERROR: {e}")
    import traceback
    traceback.print_exc()

print("Done")
