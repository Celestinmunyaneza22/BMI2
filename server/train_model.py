import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import joblib
import numpy as np


def train_model():
    # Dummy training dataset (you can replace with real data)
    data = pd.DataFrame({
        "weight": np.random.uniform(40, 120, 500),
        "height": np.random.uniform(1.4, 2.0, 500),
        "age": np.random.randint(16, 70, 500),
        "calories": np.random.uniform(1500, 3500, 500),
        "exercise": np.random.uniform(0, 10, 500),
        "sleep": np.random.uniform(4, 10, 500),
        "stress": np.random.uniform(1, 10, 500),
    })

    # Calculate current BMI
    data["bmi_now"] = data["weight"] / (data["height"] ** 2)

    # Simulate future BMI change based on lifestyle
    data["bmi_future"] = (
        data["bmi_now"]
        - (data["exercise"] * 0.13)
        + (data["stress"] * 0.07)
        - (data["sleep"] * 0.04)
        + np.random.normal(0, 0.5, 500)
    )

    X = data[["weight", "height", "age", "calories", "exercise", "sleep", "stress"]]
    y = data["bmi_future"]

    model = RandomForestRegressor(n_estimators=250, random_state=42)
    model.fit(X, y)

    joblib.dump(model, "model.pkl")
    print("Model trained and saved as model.pkl")

if __name__ == "__main__":
    train_model()
