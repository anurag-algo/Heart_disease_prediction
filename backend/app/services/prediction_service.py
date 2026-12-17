from app.ml.model import predict_heart_disease


def generate_prediction(patient_data):

    # Call the ML prediction function
    prediction = predict_heart_disease(patient_data)

    return {
        "prediction": prediction
    }