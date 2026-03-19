# AI Career Navigator Pro 🎯

> **From Skills to Dream Company** — The only platform that combines ML prediction, real market data, and skill assessment to help you make the right career decision.

---

## 🏗️ Project Structure

```
Fasatho_final/
├── frontend/          React + Vite + Tailwind (port 5173)
├── backend/           Node.js + Express + MongoDB (port 5000)
├── ml-model/          Python Flask + Scikit-learn (port 5001)
└── README.md
```

---

## 🚀 Quick Start

### 1. Start the ML Service (optional but recommended)
```bash
cd ml-model
pip install flask flask-cors scikit-learn joblib numpy
python train.py      # generates model.pkl
python predict.py    # starts Flask on :5001
```

### 2. Start the Backend
```bash
cd backend
npm install
npm run dev          # starts Express on :5000 (MongoDB: localhost:27017)
```

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev          # starts Vite dev server on :5173
```

### 4. Open Browser
Visit: **http://localhost:5173**

---

## 🔥 Features

| # | Feature | Description |
|---|---------|-------------|
| 1 | 🤖 **ML Prediction** | Logistic Regression model (scikit-learn) predicts success % |
| 2 | 📐 **Rule-Based Engine** | `0.5×Skill + 0.2×Interest + 0.3×Effort` formula |
| 3 | 🔍 **Reality Gap Detector** | Missing skills, gap level, skill match % |
| 4 | 🧪 **Skill Assessment** | MCQ engine for 8 skills, 5 questions each with 30s timer |
| 5 | 📊 **Skill Demand Data** | 20 skills with real-world demand % from Kaggle/SO/LinkedIn |
| 6 | ⚠️ **Risk Warning** | Low/Medium/High risk alerts with action steps |
| 7 | 💡 **Alternative Suggestions** | Top 4 alternative careers based on current skills |
| 8 | 🗺️ **Roadmap Generator** | 6-week day-wise plan tailored to dream company |
| 9 | 📈 **Progress Tracker** | Daily study log with bar chart vs. target |
| 10 | 🔔 **Notifications** | In-app bell with study reminders and skill tips |
| 11 | ⚖️ **Career Comparison** | Radar chart comparing up to 3 careers |
| 12 | 🔮 **Improvement Simulation** | Shows success if study hours/skills increase |

---

## 🤖 ML Model Details

- **Type**: Logistic Regression (scikit-learn)
- **Training Data**: 500 synthetic samples based on real-world career success patterns
- **Features**: `skill_score`, `study_hours`, `interest_level`, `skills_matched`
- **Output**: Success probability (0–100%)
- **Data Sources**: Stack Overflow Developer Survey, Kaggle Job Skills Dataset, LinkedIn Trends 2023–2024
- **Fallback**: If ML service is offline, rule-based prediction is used automatically

---

## 🎯 Demo Flow

1. **Home** → Click "Predict My Career Now"
2. **Input Step 1** → Select Google, Software Developer, 25 LPA
3. **Input Step 2** → Click "I don't know / Take assessment"
4. **Input Step 3** → Set study hours and interest level
5. **Assessment** → Answer 5 MCQs per skill, get scored (Beginner/Intermediate/Advanced)
6. **Dashboard → Overview** → See ML + Rule-based + Combined scores, risk alert, skill gaps
7. **Dashboard → Roadmap** → Browse 6-week day-wise plan
8. **Dashboard → Tracker** → Log today's study hours
9. **Dashboard → Compare** → Compare up to 3 career paths side-by-side

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/career/skills-demand` | Skill demand % from dataset |
| POST | `/api/career/predict` | Rule-based career prediction |
| POST | `/api/career/roadmap` | Generate 6-week roadmap |
| POST | `/api/career/comparison` | Compare multiple careers |
| GET | `/api/assessment/questions/:skill` | MCQ questions for a skill |
| POST | `/api/assessment/score` | Score submitted answers |
| POST | `/api/ml/predict` | ML + rule-based combined prediction |
| GET | `/api/ml/health` | ML service health check |
| POST | `/predict` *(port 5001)* | Python ML direct prediction |

---

## 💻 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS v4, Framer Motion, Recharts, React Router |
| Backend | Node.js, Express.js, Mongoose, Axios |
| Database | MongoDB |
| ML | Python, Flask, scikit-learn, joblib |
| Fonts | Inter, Outfit (Google Fonts) |
