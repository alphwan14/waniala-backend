const axios = require('axios');

async function testPayment() {
  try {
    const paymentData = {
      "TransactionType": "Pay Bill",
      "TransID": "TEST" + Date.now(),
      "TransTime": "20241109230100",
      "TransAmount": "100.00",
      "BusinessShortCode": "6465536", // Use sandbox shortcode
      "BillRefNumber": "TestPayment",
      "InvoiceNumber": "",
      "OrgAccountBalance": "100000.00",
      "ThirdPartyTransID": "",
      "MSISDN": "254756528219",
      "FirstName": "Test Customer"
    };

    console.log('🚀 Sending test payment to confirmation endpoint...');
    
    const response = await axios.post('http://localhost:3001/api/confirmation', paymentData, {
      timeout: 5000 // 5 second timeout
    });
    
    console.log('✅ Payment simulation successful:', response.data);
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ Server is not running on port 3001');
      console.log('💡 Run this command first: node server.js');
    } else if (error.response) {
      console.log('❌ Server responded with error:', error.response.data);
    } else {
      console.log('❌ Payment simulation failed:', error.message);
    }
  }
}

testPayment();