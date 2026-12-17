from app.schemas import PatientInput
from app.ml.model import predict_heart_disease


def test_real_model_prediction():
    patient = PatientInput(
        age=45,
        sex="M",
        chest_pain="ATA",
        resting_bp=130,
        cholesterol=240,
        fasting_bs=0,
        resting_ecg="Normal",
        max_hr=150,
        exercise_angina="N",
        oldpeak=1.0,
        st_slope="Up"
    )

    prediction = predict_heart_disease(patient)

    assert prediction in (0, 1)