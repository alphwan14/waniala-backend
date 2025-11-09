const express = require('express');
const axios = require('axios');
const router = express.Router();

const CONSUMER_KEY = process.env.CONSUMER_KEY;
const CONSUMER_SECRET = process.env.CONSUMER_SECRET;
const MPESA_SHORTCODE = process.env.MPESA_SHORTCODE || '6465536';
const MPESA_BASE_URL = process.env.MPESA_BASE_URL || 'https://sandbox.safaricom.co.ke';
const BACKEND_URL = process.env.BACKEND_URL || 'https://waniala-backend.onrender.com';

// Get OAuth token
const getToken = async () => {
  const auth = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString('base64');
  const response = await axios.get(
    `${MPESA_BASE_URL}/oauth/v1/generate?grant_type=client_credentials`,
    {
      headers: {
        Authorization: `Basic ${auth}`
      }
    }
  );
  return response.data.access_token;
};

// Register C2B URLs
router.post('/', async (req, res) => {
  try {
    if (!CONSUMER_KEY || !CONSUMER_SECRET) {
      return res.status(500).json({
        status: 'error',
        message: 'M-Pesa credentials not configured'
      });
    }

    const token = await getToken();
    const confirmationUrl = req.body.confirmationUrl || `${BACKEND_URL}/api/confirmation`;
    const validationUrl = req.body.validationUrl || `${BACKEND_URL}/api/validation`;
    const responseType = req.body.responseType || 'Completed';

    const response = await axios.post(
      `${MPESA_BASE_URL}/mpesa/c2b/v1/registerurl`,
      {
        ShortCode: MPESA_SHORTCODE,
        ResponseType: responseType,
        ConfirmationURL: confirmationUrl,
        ValidationURL: validationUrl
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );

    res.json({
      status: 'success',
      message: 'URLs registered successfully',
      data: response.data,
      registeredUrls: {
        confirmationUrl,
        validationUrl,
        shortcode: MPESA_SHORTCODE
      }
    });
  } catch (error) {
    console.error('URL registration error:', error.response?.data || error.message);
    res.status(500).json({
      status: 'error',
      message: error.response?.data?.errorMessage || 'Failed to register URLs',
      error: error.message
    });
  }
});

module.exports = router;

