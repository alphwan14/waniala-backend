/**
 * Test script to verify Firebase initialization
 * Run: node test-firebase.js
 */

require('dotenv').config();
const getFirebase = require('./config/firebase');

console.log('🧪 Testing Firebase initialization...\n');

try {
  // Get Firebase admin instance
  const admin = typeof getFirebase === 'function' ? getFirebase() : getFirebase;
  
  console.log('✅ Firebase Admin SDK loaded successfully');
  console.log('📦 Admin instance:', admin ? 'Available' : 'Not available');
  
  // Test Firestore connection
  const db = admin.firestore();
  console.log('✅ Firestore instance created');
  
  // Test a simple read operation
  console.log('\n🔍 Testing Firestore connection...');
  db.collection('_test').limit(1).get()
    .then(() => {
      console.log('✅ Firestore connection successful!');
      console.log('\n🎉 All tests passed! Firebase is properly configured.');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Firestore connection test failed:', error.message);
      console.error('\n💡 This might be a permissions issue. Check your Firestore security rules.');
      process.exit(1);
    });
    
} catch (error) {
  console.error('❌ Firebase initialization failed:');
  console.error('   Error:', error.message);
  console.error('\n📝 Troubleshooting:');
  console.error('   1. Check that FIREBASE_SERVICE_ACCOUNT is set in .env');
  console.error('   2. Verify the JSON is valid (no syntax errors)');
  console.error('   3. Ensure all required fields are present');
  console.error('   4. Check that the private_key includes \\n for newlines');
  process.exit(1);
}

