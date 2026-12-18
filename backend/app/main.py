from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import prediction


app = FastAPI(
    title="Heart Disease Prediction API",
    description="KNN-based educational prediction application",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173","http://localhost:5174", "http://localhost:3000","https://heart-disease-prediction-two-eta.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request logging middleware
@app.middleware("http")
async def log_requests(request, call_next):

    print(f"{request.method} {request.url.path}")

    response = await call_next(request)

    print(f"Response status: {response.status_code}")

    return response


# Register prediction routes
app.include_router(
    prediction.router,
    prefix="/api/v1",
    tags=["Prediction"]
)


@app.get("/")
def home():

    return {
        "success": True,
        "message": "Heart Disease Prediction API is running"
    }