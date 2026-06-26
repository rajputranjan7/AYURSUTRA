# 🍃 AyurSutra - MongoDB Atlas Integration Guide

## Overview
AyurSutra now supports MongoDB Atlas with App Services (formerly Realm) for authentication, database operations, and user management. This guide will walk you through the complete setup process.

## 🚀 Quick Setup Steps

### Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Sign up for free account
3. Verify your email address

### Step 2: Create Your First Cluster
1. Click "Create" → "Database"
2. Choose **M0 Sandbox** (Free tier)
3. Select your preferred **Cloud Provider** and **Region**
4. Name your cluster (e.g., `ayursutra-cluster`)
5. Click "Create Cluster" and wait for deployment (2-3 minutes)

### Step 3: Set Up App Services (Authentication)
1. In your Atlas dashboard, click **App Services** in the left sidebar
2. Click **Create a New App**
3. Choose your cluster from the dropdown
4. Name your app: `AyurSutra-Auth`
5. Select deployment model: **Global**
6. Click **Create App Service**

### Step 4: Configure Authentication
1. In your App Services dashboard, go to **Authentication** → **Authentication Providers**
2. Click **Email/Password**
3. Toggle **Enable** to ON
4. Set **User Confirmation Method**: 
   - **Automatically confirm users** (for development)
   - OR **Send a confirmation email** (for production)
5. Set **Password Reset Method**: **Send a password reset email**
6. Click **Save Draft** → **Review Draft & Deploy**

### Step 5: Configure Database Access Rules
1. Go to **Rules** → **database.collection**
2. Click **Add Collection** if needed
3. Database Name: `ayursutra`
4. Collection Name: `profiles`
5. Set the following rule for profiles collection:

```javascript
{
  "roles": [
    {
      "name": "owner",
      "apply_when": {"%%user.id": "%%root.userId"},
      "read": true,
      "write": true
    }
  ]
}
```

6. Click **Save Draft** → **Review Draft & Deploy**

### Step 6: Get Your App ID
1. In App Services dashboard, go to **App Settings** → **App ID**
2. Copy your **App ID** (looks like: `ayursutra-auth-abcdef`)

### Step 7: Configure Environment Variables
Create a `.env` file in your project root:

```env
# MongoDB Atlas Configuration
VITE_MONGODB_APP_ID=ayursutra-auth-abcdef

# App Environment
VITE_ENVIRONMENT=production

# Optional: App Metadata
VITE_APP_NAME=AyurSutra
VITE_APP_VERSION=1.0.0
```

### Step 8: Install Dependencies & Start
```bash
npm install
npm run dev
```

## 🎯 Database Schema

AyurSutra will automatically create the following collections:

### `profiles` Collection
```javascript
{
  "_id": ObjectId,
  "userId": "user-id-from-auth",
  "email": "user@clinic.com",
  "fullName": "Dr. Anika Sharma",
  "clinicName": "Prakriti Ayurveda Center",
  "phone": "+1-555-0123",
  "createdAt": ISODate,
  "updatedAt": ISODate
}
```

### Future Collections (Expandable)
- `appointments` - Patient appointment scheduling
- `patients` - Patient information and history
- `treatments` - Panchakarma treatment records
- `notifications` - System notifications and reminders

## 🔒 Security Features

### Row Level Security
- Users can only access their own profile data
- Authentication required for all database operations
- Automatic user ID validation on all queries

### Email Verification
- Optional email confirmation for new users
- Password reset via email
- Secure session management

## 🎨 AyurSutra Features Enabled

### ✅ **Authentication System**
- **User Registration**: Secure account creation with email/password
- **User Login**: Session-based authentication
- **Password Reset**: Email-based password recovery
- **Profile Management**: Store clinic and user information

### ✅ **Database Operations**
- **User Profiles**: Automatic profile creation on registration
- **Real-time Updates**: Instant data synchronization
- **Query Optimization**: Efficient data fetching
- **Offline Support**: Cached data for offline functionality

### ✅ **Development Mode**
- **Demo Mode**: Works without MongoDB setup
- **Helpful Logging**: Console messages for setup guidance
- **Graceful Degradation**: App functions with limited features

## 🛠️ Advanced Configuration

### Custom Functions (Optional)
Add server-side functions in App Services:

1. Go to **Functions** → **Create New Function**
2. Function name: `createUserProfile`
3. Authentication: **System**

```javascript
exports = function createUserProfile(userId, userData) {
  const mongodb = context.services.get("mongodb-atlas");
  const profiles = mongodb.db("ayursutra").collection("profiles");
  
  return profiles.insertOne({
    userId: userId,
    email: userData.email,
    fullName: userData.fullName,
    clinicName: userData.clinicName,
    phone: userData.phone || null,
    createdAt: new Date(),
    updatedAt: new Date()
  });
};
```

### Triggers (Optional)
Set up automatic profile creation:

1. Go to **Triggers** → **Add a Trigger**
2. Trigger Type: **Authentication**
3. Trigger Name: `onUserCreation`
4. Event Type: **Create**
5. Function: Call `createUserProfile`

## 📱 Production Deployment

### Environment Variables
For production deployment, set these variables:

```env
# Production MongoDB
VITE_MONGODB_APP_ID=your-production-app-id
VITE_ENVIRONMENT=production

# Optional: Analytics
VITE_ANALYTICS_ID=your-analytics-id
```

### Security Checklist
- ✅ Enable email confirmation for new users
- ✅ Set up proper database rules
- ✅ Configure CORS domains in App Services
- ✅ Enable audit logs
- ✅ Set up monitoring and alerts

## 🚨 Troubleshooting

### Issue: "Demo Mode" still showing
- **Solution**: Verify your `.env` file has the correct `VITE_MONGODB_APP_ID`
- **Check**: Restart your development server after creating `.env`

### Issue: Authentication not working
- **Solution**: Check your App Services authentication is enabled
- **Verify**: Email/Password provider is configured and deployed

### Issue: Database access denied
- **Solution**: Verify your database rules allow user access
- **Check**: The collection rules are properly configured

### Issue: Build errors with realm-web
- **Solution**: Run `npm install realm-web` to install the MongoDB dependency
- **Alternative**: Clear `node_modules` and run `npm install` again

## 🔄 Migration from Supabase

If migrating from Supabase:
1. Export your existing user data from Supabase
2. Update environment variables from Supabase to MongoDB
3. Run the app - authentication will automatically switch to MongoDB
4. Import user data using MongoDB Atlas tools

## 📞 Support Resources

- **MongoDB Atlas Documentation**: [docs.atlas.mongodb.com](https://docs.atlas.mongodb.com)
- **App Services Guide**: [docs.mongodb.com/realm](https://docs.mongodb.com/realm)
- **Community Forums**: [community.mongodb.com](https://community.mongodb.com)

---

**Your AyurSutra application is now powered by MongoDB Atlas! 🍃🚀**

The combination of MongoDB's flexible document database with AyurSutra's Ayurvedic practice management creates a powerful, scalable solution for modern Panchakarma clinics.