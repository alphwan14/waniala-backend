const express = require('express');
const router = express.Router();

// M-Pesa C2B Validation endpoint (optional)
// This endpoint is called by M-Pesa before processing the payment
router.post('/', async (req, res) => {
  try {
    const body = req.body;
    
    console.log('🔍 M-Pesa validation request:', body);

    // You can add validation logic here
    // For now, we'll accept all transactions
    // In production, you might want to validate:
    // - Amount limits
    // - Customer whitelist
    // - Business rules

    // Respond to M-Pesa (required)
    res.status(200).json({
      ResultCode: 0,
      ResultDesc: 'Accepted'
    });

  } catch (error) {
    console.error('❌ Validation error:', error);
    
    // Reject transaction on error
    res.status(200).json({
      ResultCode: 1,
      ResultDesc: 'Error during validation: ' + error.message
    });
  }
});

module.exports = router;




