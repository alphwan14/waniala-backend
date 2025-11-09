// test-real-payment.js - Simulate real payment to till 6465536
const axios = require('axios');

const realPaymentData = {
  "TransactionType": "Pay Bill",
  "TransID": "REAL" + Date.now(),
  "TransTime": "20241109103000", // Current date: 2024-11-09 10:30:00
  "TransAmount": "500.00", // Ksh 500
  "BusinessShortCode": "6465536", // YOUR ACTUAL TILL NUMBER
  "BillRefNumber": "PoshoMill", // This will appear in your M-Pesa message
  "InvoiceNumber": "",
  "OrgAccountBalance": "15000.00",
  "ThirdPartyTransID": "",
  "MSISDN": "254756528219", // Your test number in international format
  "FirstName": "John Doe" // Customer name
};

console.log('🚀 Simulating real payment to till 6465536...');
console.log('💰 Amount: Ksh 500.00');
console.log('📱 From: 0756528219');
console.log('🏪 To Till: 6465536');
console.log('📝 Reference: PoshoMill');

axios.post('http://localhost:3001/api/confirmation', realPaymentData)
  .then(response => {
    console.log('✅ Payment processed successfully!');
    console.log('📊 Response:', response.data);
    
    // Check what was saved to Firebase
    console.log('🔍 Check your Firebase console for:');
    console.log('   - mpesaPayments collection');
    console.log('   - poshoMillRecords collection');
  })
  .catch(error => {
    console.log('❌ Payment processing failed:');
    if (error.response) {
      console.log('   Server response:', error.response.data);
    } else {
      console.log('   Error:', error.message);
    }
  });