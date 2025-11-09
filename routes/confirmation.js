const express = require('express');
const admin = require('../config/firebase'); // Import the instance directly
const router = express.Router();

// Get Firebase admin instance directly
const getAdmin = () => {
  return admin; // Just return the instance
};

const getDb = () => {
  return getAdmin().firestore();
};

// Rest of your code remains the same...

// M-Pesa C2B Confirmation endpoint
router.post('/', async (req, res) => {
  try {
    const body = req.body;
    
    // Get Firebase admin and db instances
    const admin = getAdmin();
    const db = getDb();
    
    // Extract payment details from M-Pesa callback
    const transactionData = {
      TransID: body.TransID,
      TransAmount: parseFloat(body.TransAmount),
      MSISDN: body.MSISDN,
      FirstName: body.FirstName || body.BillRefNumber || 'Customer',
      TransTime: body.TransTime,
      BillRefNumber: body.BillRefNumber || '',
      BusinessShortCode: body.BusinessShortCode,
      OrgAccountBalance: body.OrgAccountBalance || '',
      ThirdPartyTransID: body.ThirdPartyTransID || '',
      InvoiceNumber: body.InvoiceNumber || '',
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      processed: false
    };

    console.log('📥 Received M-Pesa confirmation:', transactionData);

    // Store payment in mpesaPayments collection
    const paymentRef = await db.collection('mpesaPayments').add(transactionData);
    console.log('✅ Payment stored with ID:', paymentRef.id);

    // Parse transaction date from TransTime (format: YYYYMMDDHHmmss)
    const transTime = transactionData.TransTime;
    const transactionDate = transTime 
      ? `${transTime.substring(0, 4)}-${transTime.substring(4, 6)}-${transTime.substring(6, 8)}`
      : new Date().toISOString().split('T')[0];

    // Update or create today's record in poshoMillRecords
    const today = transactionDate;
    const todayRecordRef = db.collection('poshoMillRecords')
      .where('date', '==', today)
      .limit(1);

    const todayRecordSnapshot = await todayRecordRef.get();

    if (!todayRecordSnapshot.empty) {
      // Update existing record
      const existingRecord = todayRecordSnapshot.docs[0];
      const existingData = existingRecord.data();
      
      await existingRecord.ref.update({
        income: (existingData.income || 0) + transactionData.TransAmount,
        lastUpdated: admin.firestore.FieldValue.serverTimestamp()
      });
      
      console.log('✅ Updated existing record for', today);
    } else {
      // Create new record for today
      const newRecord = {
        id: `record_${Date.now()}`,
        date: today,
        income: transactionData.TransAmount,
        expenseDescription: '',
        expenseAmount: 0,
        electricity: 0,
        savings: 0,
        notes: `M-Pesa payment from ${transactionData.FirstName} (${transactionData.MSISDN})`,
        type: 'income',
        mpesaTransactionId: transactionData.TransID,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        lastUpdated: admin.firestore.FieldValue.serverTimestamp()
      };

      await db.collection('poshoMillRecords').add(newRecord);
      console.log('✅ Created new record for', today);
    }

    // Mark payment as processed
    await paymentRef.update({ processed: true });

    // Respond to M-Pesa (required)
    res.status(200).json({
      ResultCode: 0,
      ResultDesc: 'Confirmation received successfully'
    });

  } catch (error) {
    console.error('❌ Confirmation processing error:', error);
    
    // Still respond to M-Pesa to acknowledge receipt
    res.status(200).json({
      ResultCode: 1,
      ResultDesc: 'Error processing confirmation: ' + error.message
    });
  }
});

module.exports = router;

