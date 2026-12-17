
from fastapi import FastAPI, HTTPException

from app.schemas import PatientInput
from app.model import predict_heart_disease


app = FastAPI(
    title="Heart Disease Prediction API",
    description="KNN-based educational prediction application",
    version="1.0.0"
)


@app.get("/")
def home():

    return {
        "success": True,
        "message": "Heart Disease Prediction API is running"
    }


@app.get("/api/v1/health")
def health_check():

    return {
        "success": True,
        "status": "healthy"
    }


@app.post("/api/v1/predict")
def predict(patient: PatientInput):

    try:

        prediction = predict_heart_disease(patient)

        return {
            "success": True,
            "prediction": prediction,
            "message": (
                "Model returned class 1"
                if prediction == 1
                else "Model returned class 0"
            ),
            "disclaimer": (
                "Educational ML output only. "
                "Not a medical diagnosis."
            )
        }

    except Exception as error:

        print("Prediction error:", error)

        raise HTTPException(
            status_code=500,
            detail="Unable to generate prediction"
        )
