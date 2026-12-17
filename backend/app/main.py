from fastapi import FastAPI

app=FastAPI(
    title="Heart Disease Prediction API",
    description="API for ML-bassed heart disease prediction",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "success":True,
        "message":"Heart Disease Prediction API is running"
    }

@app.get("/health")
def health_check():
    return {
        "status":"healthy"
    }

