# Firebase Service Account .env Format Guide

## ✅ Correct Formats

### Option 1: Single-line JSON (Recommended for .env files)

```env
FIREBASE_SERVICE_ACCOUNT={"type":"service_account","project_id":"your-project","private_key_id":"...","private_key":"-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n","client_email":"...","client_id":"...","auth_uri":"...","token_uri":"...","auth_provider_x509_cert_url":"...","client_x509_cert_url":"..."}
```

**Important:** 
- Keep it on ONE line
- The `\n` in private_key will be automatically converted to actual newlines
- No quotes around the entire JSON needed

### Option 2: Escaped JSON String

```env
FIREBASE_SERVICE_ACCOUNT="{\"type\":\"service_account\",\"project_id\":\"your-project\",...}"
```

### Option 3: File Path (if you have serviceAccountKey.json)

```env
FIREBASE_SERVICE_ACCOUNT=./serviceAccountKey.json
```

Or with full path:
```env
FIREBASE_SERVICE_ACCOUNT=C:/Users/YourName/Desktop/serviceAccountKey.json
```

## ❌ Common Mistakes

### Wrong: Multi-line JSON in .env
```env
FIREBASE_SERVICE_ACCOUNT={
  "type": "service_account",
  "project_id": "your-project"
  ...
}
```
**Problem:** .env files don't support multi-line values well

### Wrong: Missing \n in private_key
```env
FIREBASE_SERVICE_ACCOUNT={"private_key":"-----BEGIN PRIVATE KEY-----MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC...-----END PRIVATE KEY-----"}
```
**Problem:** Private key needs actual newlines, use `\n` in the JSON string

### Wrong: Extra quotes
```env
FIREBASE_SERVICE_ACCOUNT='{"type":"service_account",...}'
```
**Problem:** The code handles quotes, but it's cleaner without them

## 🔍 How to Get Your Service Account JSON

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to **Settings** (gear icon) > **Project settings**
4. Click **Service accounts** tab
5. Click **Generate new private key**
6. Download the JSON file
7. Open it and copy the entire contents

## 📝 Quick Test

Run the test script to verify your configuration:

```bash
node test-firebase.js
```

This will:
- ✅ Check if FIREBASE_SERVICE_ACCOUNT is set
- ✅ Validate JSON format
- ✅ Test Firestore connection
- ✅ Show detailed error messages if something's wrong

## 🛠️ Troubleshooting

### Error: "FIREBASE_SERVICE_ACCOUNT environment variable is not set"
- Make sure `.env` file exists in `waniala-backend/` directory
- Verify the variable name is exactly `FIREBASE_SERVICE_ACCOUNT`
- Check that `require('dotenv').config()` is called before requiring firebase config

### Error: "Failed to parse JSON"
- Validate your JSON at [jsonlint.com](https://jsonlint.com/)
- Make sure it's on a single line
- Check for escaped quotes: `\"` not `"`

### Error: "Service account missing required fields"
- Ensure these fields exist: `type`, `project_id`, `private_key`, `client_email`
- The downloaded JSON should have all fields

### Error: "Invalid private key"
- Make sure `\n` characters are in the private_key string
- The private key should look like: `"-----BEGIN PRIVATE KEY-----\\n...\\n-----END PRIVATE KEY-----\\n"`

## 💡 Pro Tip

If you're having trouble with the JSON format, use the file path option:

1. Place `serviceAccountKey.json` in `waniala-backend/` directory
2. Add to `.gitignore` (already done)
3. Set in `.env`:
   ```env
   FIREBASE_SERVICE_ACCOUNT=./serviceAccountKey.json
   ```

This is often easier than dealing with JSON escaping in .env files!

