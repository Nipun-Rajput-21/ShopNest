const express = require('express');
const { processCardPayment } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/card', protect, processCardPayment);

module.exports = router;
