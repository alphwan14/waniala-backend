const admin = require('firebase-admin');
const path = require('path');
const fs = require('fs');

// Initialize Firebase immediately and export the instance
function initializeFirebase() {
  try {
    // If already initialized, return the instance
    if (admin.apps.length > 0) {
      return admin;
    }

    // Load service account
    const serviceAccountPath = path.resolve('serviceAccountKey.json');
    if (!fs.existsSync(serviceAccountPath)) {
      throw new Error('Service account file not found: ' + serviceAccountPath);
    }

    const serviceAccount = require(serviceAccountPath);
    
    // Initialize Firebase
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL: `https://${serviceAccount.project_id}.firebaseio.com`
    });

    console.log('✅ Firebase Admin SDK initialized successfully');
    return admin;
    
  } catch (error) {
    console.error('❌ Firebase initialization failed:', error.message);
    throw error;
  }
}

// Initialize immediately and export the instance
module.exports = initializeFirebase();