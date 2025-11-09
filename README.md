# Waniala Backend - M-Pesa C2B Integration

Backend server for integrating M-Pesa C2B payments with Waniala business management system.

## Features

- M-Pesa Daraja API OAuth token generation
- C2B URL registration for Till Number 6465536
- Payment confirmation handling
- Automatic Firestore updates for payments and income records
- Real-time payment processing

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
CONSUMER_KEY=your_consumer_key
CONSUMER_SECRET=your_consumer_secret
MPESA_SHORTCODE=6465536
MPESA_ENVIRONMENT=sandbox
MPESA_BASE_URL=https://sandbox.safaricom.co.ke
FIREBASE_SERVICE_ACCOUNT={"type":"service_account",...}
PORT=3001
BACKEND_URL=https://waniala-backend.onrender.com
```

### 3. Firebase Service Account

You need to provide your Firebase service account JSON. You can either:

**Option A:** Set `FIREBASE_SERVICE_ACCOUNT` as a JSON string in `.env`

**Option B:** Place `firebase-service-account.json` in the root and set the path in `.env`

### 4. Run Locally

```bash
npm run dev
```

### 5. Register URLs with M-Pesa

After deploying, register your confirmation and validation URLs:

```bash
POST https://waniala-backend.onrender.com/api/register-url
```

Or use the M-Pesa Daraja portal to register:
- Confirmation URL: `https://waniala-backend.onrender.com/api/confirmation`
- Validation URL: `https://waniala-backend.onrender.com/api/validation`
- Shortcode: 6465536
- Response Type: Completed

## API Endpoints

### GET `/api/token`
Generate OAuth token from Safaricom Daraja API.

### POST `/api/register-url`
Register C2B callback URLs with M-Pesa.

**Body:**
```json
{
  "confirmationUrl": "https://waniala-backend.onrender.com/api/confirmation",
  "validationUrl": "https://waniala-backend.onrender.com/api/validation",
  "responseType": "Completed"
}
```

### POST `/api/confirmation`
Receives payment confirmations from M-Pesa (webhook).

### POST `/api/validation`
Receives payment validation requests from M-Pesa (webhook).

## Deployment

### Render

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables in Render dashboard
6. Deploy!

### Railway

1. Create a new project on Railway
2. Connect your GitHub repository
3. Add environment variables
4. Deploy!

## Firestore Collections

### `mpesaPayments`
Stores all M-Pesa payment confirmations:
- TransID
- TransAmount
- MSISDN
- FirstName
- TransTime
- BillRefNumber
- timestamp
- processed

### `poshoMillRecords`
Updated automatically when payments are received:
- date
- income (incremented with payment amount)
- mpesaTransactionId
- notes (includes payer info)

## Testing

Use the M-Pesa C2B Simulator in the Daraja portal to test payments:
1. Go to Daraja Portal > C2B Simulator
2. Enter Till Number: 6465536
3. Enter amount and phone number
4. Check Firestore for the new payment record

