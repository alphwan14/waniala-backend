# Deployment Guide

Quick deployment guide for Waniala Backend.

## 🚀 Render Deployment

### Step 1: Prepare Repository
1. Ensure `waniala-backend` is in your repository
2. Commit all changes

### Step 2: Create Render Service
1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **New** > **Web Service**
3. Connect your repository
4. Select the repository and branch

### Step 3: Configure Service
- **Name:** `waniala-backend`
- **Environment:** `Node`
- **Build Command:** `cd waniala-backend && npm install`
- **Start Command:** `cd waniala-backend && npm start`
- **Plan:** Free (or paid for better performance)

### Step 4: Add Environment Variables
Click **Environment** tab and add:

```
CONSUMER_KEY=IsbYjaGVSfl6yeqIeV4GLYGeXGstFtBOb5nXWPBOyTZC2xYX
CONSUMER_SECRET=j9k7Xh6GygSLALR07rL5GtnIMGQLKlB6azqpG1ZeWFGBnQRGGDQYX1A6POeeOWzV
MPESA_SHORTCODE=6465536
MPESA_ENVIRONMENT=sandbox
MPESA_BASE_URL=https://sandbox.safaricom.co.ke
FIREBASE_SERVICE_ACCOUNT=<paste your JSON here>
PORT=3001
NODE_ENV=production
BACKEND_URL=https://waniala-backend.onrender.com
```

**Important:** For `FIREBASE_SERVICE_ACCOUNT`, paste the entire JSON as a single line. Render will handle it correctly.

### Step 5: Deploy
Click **Create Web Service** and wait for deployment.

### Step 6: Get Your URL
After deployment, your backend will be at:
`https://waniala-backend.onrender.com`

Update `BACKEND_URL` environment variable with this URL.

## 🚂 Railway Deployment

### Step 1: Install Railway CLI
```bash
npm i -g @railway/cli
```

### Step 2: Login
```bash
railway login
```

### Step 3: Initialize Project
```bash
cd waniala-backend
railway init
```

### Step 4: Add Environment Variables
```bash
railway variables set CONSUMER_KEY=IsbYjaGVSfl6yeqIeV4GLYGeXGstFtBOb5nXWPBOyTZC2xYX
railway variables set CONSUMER_SECRET=j9k7Xh6GygSLALR07rL5GtnIMGQLKlB6azqpG1ZeWFGBnQRGGDQYX1A6POeeOWzV
railway variables set MPESA_SHORTCODE=6465536
railway variables set MPESA_ENVIRONMENT=sandbox
railway variables set MPESA_BASE_URL=https://sandbox.safaricom.co.ke
railway variables set FIREBASE_SERVICE_ACCOUNT='{"type":"service_account",...}'
railway variables set PORT=3001
railway variables set NODE_ENV=production
```

### Step 5: Deploy
```bash
railway up
```

### Step 6: Get Your URL
```bash
railway domain
```

## ✅ Post-Deployment Checklist

1. **Test Health Endpoint**
   ```bash
   curl https://waniala-backend.onrender.com/
   ```
   Should return: `{"status":"success","message":"Waniala M-Pesa Backend API"}`

2. **Test Token Generation**
   ```bash
   curl https://waniala-backend.onrender.com/api/token
   ```
   Should return access token

3. **Register URLs**
   ```bash
   curl -X POST https://waniala-backend.onrender.com/api/register-url \
     -H "Content-Type: application/json" \
     -d '{
       "confirmationUrl": "https://waniala-backend.onrender.com/api/confirmation",
       "validationUrl": "https://waniala-backend.onrender.com/api/validation",
       "responseType": "Completed"
     }'
   ```

4. **Test with M-Pesa Simulator**
   - Go to Daraja Portal > C2B Simulator
   - Send test payment
   - Check Firestore for new payment

## 🔍 Monitoring

### Render
- View logs: Dashboard > Service > Logs
- View metrics: Dashboard > Service > Metrics

### Railway
- View logs: `railway logs`
- View metrics: Railway Dashboard

## 🐛 Troubleshooting

**Issue:** Service won't start
- Check logs for errors
- Verify all environment variables are set
- Ensure `package.json` has correct start script

**Issue:** M-Pesa callbacks not working
- Verify backend URL is accessible
- Check CORS settings
- Verify URLs are registered in Daraja portal

**Issue:** Firebase connection fails
- Verify `FIREBASE_SERVICE_ACCOUNT` JSON is valid
- Check Firebase project permissions
- Ensure Firestore is enabled




