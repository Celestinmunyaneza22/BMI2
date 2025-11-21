from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np

app = FastAPI()

# Load trained model
model = joblib.load("model.pkl")

# Input model for prediction
class UserData(BaseModel):
    weight: float
    height: float
    age: int
    calories: float
    exercise: float  # weekly hours
    sleep: float     # daily hours
    stress: float    # 1–10 scale

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or ["http://localhost:5173"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/status")
def status():
    return {"message": "ML Health Predictor API running"}

@app.post("/predict")
def predict(data: UserData):
    X = np.array([
        [
            data.weight,
            data.height,
            data.age,
            data.calories,
            data.exercise,
            data.sleep,
            data.stress,
        ]
    ])

    future_bmi = float(model.predict(X)[0])
    
    # BMI Health Categories:
    if future_bmi < 18.5:
        risk = "Underweight"
    elif future_bmi < 25:
        risk = "Healthy"
    elif future_bmi < 30:
        risk = "Overweight"
    else:
        risk = "Obese"

    return {
        "future_bmi": round(future_bmi, 2),
        "risk_category": risk,
    }
