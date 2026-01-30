import tensorflow as tf

print("Loading risk model...")
tf.keras.models.load_model("model/risk_model.h5", compile=False)
print("Risk model OK")

print("Loading subtype model...")
tf.keras.models.load_model("model/subtype_model.h5", compile=False)
print("Subtype model OK")
