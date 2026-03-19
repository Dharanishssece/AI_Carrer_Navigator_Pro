const express = require('express');
const router = express.Router();
const { mlPredict, mlHealth } = require('../controllers/mlController');

router.post('/predict', mlPredict);
router.get('/health', mlHealth);

module.exports = router;
