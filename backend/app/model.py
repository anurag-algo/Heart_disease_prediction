
import joblib
import pandas as pd

from pathlib import Path


# Resolve model directory
BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_DIR = BASE_DIR / "models"


# Load trained artifacts
model = joblib.load(
    MODEL_DIR / "knn_heart_model.pkl"
)

scaler = joblib.load(
    MODEL_DIR / "heart_scaler.pkl"
)

expected_columns = joblib.load(
    MODEL_DIR / "heart_columns.pkl"
)


def predict_heart_disease(patient_data):

    # Step 1: Create raw input dictionary
    raw_input = {
        "Age": patient_data.age,
        "RestingBP": patient_data.resting_bp,
        "Cholesterol": patient_data.cholesterol,
        "FastingBS": patient_data.fasting_bs,
        "MaxHR": patient_data.max_hr,
        "Oldpeak": patient_data.oldpeak,

        "Sex_" + patient_data.sex: 1,

        "ChestPainType_" + patient_data.chest_pain: 1,

        "RestingECG_" + patient_data.resting_ecg: 1,

        "ExerciseAngina_" + patient_data.exercise_angina: 1,

        "ST_Slope_" + patient_data.st_slope: 1
    }

    # Step 2: Create DataFrame
    input_df = pd.DataFrame([raw_input])

    # Step 3: Fill missing columns
    for col in expected_columns:

        if col not in input_df.columns:
            input_df[col] = 0

    # Step 4: Maintain training column order
    input_df = input_df[expected_columns]

    # Step 5: Scale input
    scaled_input = scaler.transform(input_df)

    # Step 6: Predict
    prediction = model.predict(scaled_input)[0]

    return int(prediction)
