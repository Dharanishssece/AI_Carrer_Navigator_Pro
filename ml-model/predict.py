"""
AI Career Navigator Pro – ML Prediction Microservice
Flask API that exposes the trained ML model for career success prediction.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import os

app = Flask(__name__)
CORS(app)

MODEL_PATH = os.path.join(os.path.dirname(__file__), 'model.pkl')

# Load the model at startup
model = None
if os.path.exists(MODEL_PATH):
    model = joblib.load(MODEL_PATH)
    print("✅ Model loaded successfully")
else:
    print("⚠️  model.pkl not found. Run train.py first.")


@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'ok',
        'model_loaded': model is not None
    })


@app.route('/predict', methods=['POST'])
def predict():
    if model is None:
        return jsonify({'error': 'Model not loaded. Run train.py first.'}), 503

    data = request.get_json()
    if not data:
        return jsonify({'error': 'No data provided'}), 400

    try:
        skill_score = float(data.get('skill_score', 50))
        study_hours = float(data.get('study_hours', 4))
        interest_level = float(data.get('interest_level', 5))
        skills_matched = float(data.get('skills_matched', 3))

        # Validate ranges
        skill_score = max(0, min(100, skill_score))
        study_hours = max(1, min(12, study_hours))
        interest_level = max(1, min(10, interest_level))
        skills_matched = max(0, min(10, skills_matched))

        features = np.array([[skill_score, study_hours, interest_level, skills_matched]])
        
        # Get prediction and probability
        prediction = model.predict(features)[0]
        proba = model.predict_proba(features)[0]
        success_probability = float(proba[1])  # probability of class 1 (success)

        # Calculate confidence (distance from 0.5)
        confidence = abs(success_probability - 0.5) * 2

        return jsonify({
            'success_probability': round(success_probability * 100, 2),
            'prediction': int(prediction),
            'confidence': round(confidence * 100, 2),
            'model_type': 'LogisticRegression',
            'features_used': {
                'skill_score': skill_score,
                'study_hours': study_hours,
                'interest_level': interest_level,
                'skills_matched': skills_matched
            }
        })

    except (ValueError, KeyError) as e:
        return jsonify({'error': f'Invalid input: {str(e)}'}), 400


if __name__ == '__main__':
    print("🚀 ML Prediction Service starting on port 5001...")
    app.run(host='0.0.0.0', port=5001, debug=False)
