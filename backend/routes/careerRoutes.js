const express = require('express');
const router = express.Router();
const { getSkillsDemand, predictCareer, compareCareer, getAllCareers, generateRoadmap } = require('../controllers/careerController');

router.get('/skills-demand', getSkillsDemand);
router.post('/predict', predictCareer);
router.post('/comparison', compareCareer);
router.get('/all-careers', getAllCareers);
router.post('/roadmap', generateRoadmap);

module.exports = router;
