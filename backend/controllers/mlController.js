const axios = require('axios');
const { calculateRuleBasedScore } = require('../utils/scoring');

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:5001';

// POST /api/ml/predict
const mlPredict = async (req, res) => {
  const { skill_score = 50, study_hours = 4, interest_level = 5, skills_matched = 3 } = req.body;

  // Always calculate rule-based score
  const ruleScore = calculateRuleBasedScore({
    skillScore: skill_score,
    studyHours: study_hours,
    interestLevel: interest_level,
    skills: [],
    targetCareer: 'Software Developer'
  });

  try {
    // Try to get ML prediction
    const mlResponse = await axios.post(`${ML_SERVICE_URL}/predict`, {
      skill_score, study_hours, interest_level, skills_matched
    }, { timeout: 3000 });

    const mlPrediction = mlResponse.data;
    const combinedScore = Math.round(
      mlPrediction.success_probability * 0.6 + ruleScore * 0.4
    );

    res.json({
      success: true,
      data: {
        ml_prediction: mlPrediction.success_probability,
        rule_based_score: ruleScore,
        combined_score: combinedScore,
        confidence: mlPrediction.confidence,
        model_type: mlPrediction.model_type,
        ml_available: true
      }
    });
  } catch (mlErr) {
    // ML service unavailable - use rule-based only
    res.json({
      success: true,
      data: {
        ml_prediction: ruleScore,
        rule_based_score: ruleScore,
        combined_score: ruleScore,
        confidence: 70,
        model_type: 'RuleBasedFallback',
        ml_available: false,
        note: 'ML service unavailable. Using rule-based prediction.'
      }
    });
  }
};

// GET /api/ml/health
const mlHealth = async (req, res) => {
  try {
    const r = await axios.get(`${ML_SERVICE_URL}/health`, { timeout: 2000 });
    res.json({ success: true, ml_service: r.data });
  } catch {
    res.json({ success: true, ml_service: { status: 'unavailable' } });
  }
};

module.exports = { mlPredict, mlHealth };
