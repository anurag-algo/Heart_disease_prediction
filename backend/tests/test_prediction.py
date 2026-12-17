
from fastapi.testclient import TestClient
from unittest.mock import patch

from app.main import app


client = TestClient(app)


def test_prediction_endpoint():

    payload = {
        "age": 45,
        "sex": "M",
        "chest_pain": "ATA",
        "resting_bp": 130,
        "cholesterol": 240,
        "fasting_bs": 0,
        "resting_ecg": "Normal",
        "max_hr": 150,
        "exercise_angina": "N",
        "oldpeak": 1.0,
        "st_slope": "Up"
    }

    with patch(
        "app.routes.prediction.generate_prediction",
        return_value={"prediction": 1}
    ):

        response = client.post(
            "/api/v1/predict",
            json=payload
        )

    assert response.status_code == 200

    data = response.json()

    assert data["success"] is True
    assert data["prediction"] == 1


def test_invalid_patient_input():

    payload = {
        "age": -10,
        "sex": "M",
        "chest_pain": "ATA",
        "resting_bp": 130,
        "cholesterol": 240,
        "fasting_bs": 0,
        "resting_ecg": "Normal",
        "max_hr": 150,
        "exercise_angina": "N",
        "oldpeak": 1.0,
        "st_slope": "Up"
    }

    response = client.post(
        "/api/v1/predict",
        json=payload
    )

    assert response.status_code == 422