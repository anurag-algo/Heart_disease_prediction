from fastapi import APIRouter, HTTPException

from app.schemas import PatientInput
from app.services.prediction_service import generate_prediction


router = APIRouter()

@router.get("/health")
def health_check():
    return {
        "success": True,
        "status": "healthy"
    }


@router.post("/predict")
def predict(patient: PatientInput):

    try:

        result = generate_prediction(patient)

        prediction = result["prediction"]

        return {
            "success": True,
            "prediction": prediction,
            "message": (
                "Model returned class 1"
                if prediction == 1
                else "Model returned class 0"
            ),
            "disclaimer": "Educational ML output only. Not a medical diagnosis."
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to generate prediction"
        )