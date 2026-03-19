"""
AI Career Navigator Pro – ML Model Training
Trains a Logistic Regression model on synthetic career success data
based on patterns from Stack Overflow Developer Survey & Kaggle datasets.
"""

import numpy as np
import joblib
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

np.random.seed(42)

def generate_training_data(n_samples=500):
    """
    Generate synthetic training data inspired by real-world career success patterns.
    Features:
        - skill_score: Assessment score percentage (0-100)
        - study_hours: Daily study hours (1-12)
        - interest_level: Interest level (1-10)
        - skills_matched: Number of required skills matched (0-10)
    Label:
        - success: 1 = career success (probability >= 0.6), 0 = otherwise
    """
    skill_score = np.random.uniform(10, 100, n_samples)
    study_hours = np.random.uniform(1, 12, n_samples)
    interest_level = np.random.uniform(1, 10, n_samples)
    skills_matched = np.random.randint(0, 11, n_samples)

    # Success probability formula based on weighted features
    raw_score = (
        0.40 * (skill_score / 100) +
        0.25 * (study_hours / 12) +
        0.20 * (interest_level / 10) +
        0.15 * (skills_matched / 10)
    )

    # Add some realistic noise
    noise = np.random.normal(0, 0.05, n_samples)
    probability = np.clip(raw_score + noise, 0, 1)

    # Binary label: success if probability >= 0.55
    success = (probability >= 0.55).astype(int)

    X = np.column_stack([skill_score, study_hours, interest_level, skills_matched])
    return X, success, probability

def train_model():
    print("Generating training data...")
    X, y, probabilities = generate_training_data(500)

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    print("Training Logistic Regression model...")
    pipeline = Pipeline([
        ('scaler', StandardScaler()),
        ('model', LogisticRegression(max_iter=1000, random_state=42))
    ])

    pipeline.fit(X_train, y_train)

    y_pred = pipeline.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"Model Accuracy: {accuracy * 100:.2f}%")

    joblib.dump(pipeline, 'model.pkl')
    print("Model saved to model.pkl")

    return pipeline

if __name__ == '__main__':
    train_model()
    print("Training complete!")
