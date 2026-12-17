from fastapi import FastAPI, HTTPException, status

app=FastAPI(
    title="Heart Disease Prediction API",
    description="ML-bassed heart disease prediction service",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "success":True,
        "message":"Welcome to Heart Disease Prediction API"
    }

@app.get("/api.v1/health")
def health_check():
    return {
        "success":True,
        "status":"healthy"
    }


@app.get("/api/v1/model-info")
def model_info():
    return {
        "success":True,
        "model_name":"Logistic Regression Classifier",
        "dataset":"Kaggle Heart Disease Dataset",
        "accuracy":"~ 87%"
    }

@app.get("api/v1/test-error")
def test_error():
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="This is a test error"
    )