const express = require('express');
const axios = require('axios');
const router = express.Router();

const CONSUMER_KEY = process.env.CONSUMER_KEY;
const CONSUMER_SECRET = process.env.CONSUMER_SECRET;
const MPESA_BASE_URL = process.env.MPESA_BASE_URL || 'https://sandbox.safaricom.co.ke';

// Generate OAuth token from Safaricom Daraja API
router.get('/', async (req, res) => {
  try {
    if (!CONSUMER_KEY || !CONSUMER_SECRET) {
      return res.status(500).json({
        status: 'error',
        message: 'M-Pesa credentials not configured'
      });
    }

    // Create base64 encoded credentials
    const auth = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString('base64');

    const response = await axios.get(
      `${MPESA_BASE_URL}/oauth/v1/generate?grant_type=client_credentials`,
      {
        headers: {
          Authorization: `Basic ${auth}`
        }
      }
    );

    const { access_token, expires_in } = response.data;

    res.json({
      status: 'success',
      access_token,
      expires_in,
      message: 'Token generated successfully'
    });
  } catch (error) {
    console.error('Token generation error:', error.response?.data || error.message);
    res.status(500).json({
      status: 'error',
      message: error.response?.data?.errorMessage || 'Failed to generate token',
      error: error.message
    });
  }
});

module.exports = router;




