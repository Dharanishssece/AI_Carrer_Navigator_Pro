const express = require('express');
const router = express.Router();
const { getQuestions, getAvailableSkills, scoreAssessment } = require('../controllers/assessmentController');

router.get('/questions/:skill', getQuestions);
router.get('/skills', getAvailableSkills);
router.post('/score', scoreAssessment);

module.exports = router;
