// Load environment variables FIRST
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const initializeFirebase = require('./config/firebase');
const tokenRouter = require('./routes/token');
const registerUrlRouter = require('./routes/register-url');
const confirmationRouter = require('./routes/confirmation');
const validationRouter = require('./routes/validation');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'success', 
    message: 'Waniala M-Pesa Backend API',
    version: '1.0.0'
  });
});

// Enhanced test endpoint in server.js
app.get('/api/test-firebase', async (req, res) => {
  try {
    const admin = require('./config/firebase');
    const db = admin.firestore();
    
    // Test Firestore write operation
    const testRef = db.collection('connectionTests').doc('server-test');
    await testRef.set({
      message: 'Firebase connection test',
      timestamp: new Date(),
      status: 'success'
    });
    
    // Test Firestore read operation
    const doc = await testRef.get();
    
    res.json({
      status: 'success',
      message: 'Firebase Firestore is fully operational',
      projectId: admin.app().options.credential.projectId,
      firestore: {
        write: true,
        read: true,
        data: doc.data()
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Firestore test failed',
      error: error.message
    });
  }
});
// Routes
app.use('/api/token', tokenRouter);
app.use('/api/register-url', registerUrlRouter);
app.use('/api/confirmation', confirmationRouter);
app.use('/api/validation', validationRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    status: 'error', 
    message: err.message || 'Internal server error' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Waniala Backend Server running on port ${PORT}`);
  console.log(`📡 Environment: ${process.env.MPESA_ENVIRONMENT || 'sandbox'}`);
});

module.exports = app;


