# 🌿 AyurSutra - Supabase Integration Guide

## Overview
AyurSutra is a Panchakarma Management Software designed for Ayurvedic clinics and practitioners. This guide will help you connect your application to Supabase for authentication and data management.

## 🚀 Quick Setup

### Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization
4. Fill in project details:
   - **Name**: `ayursutra-clinic` (or your preferred name)
   - **Database Password**: Create a strong password
   - **Region**: Choose closest to your location
5. Click "Create new project" and wait for setup to complete

### Step 2: Get Your Project Credentials
1. In your Supabase dashboard, go to **Settings > API**
2. Copy these values:
   - **Project URL** (looks like: `https://abcdefghijk.supabase.co`)
   - **API Key (anon/public)** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

### Step 3: Configure Environment Variables
Create a `.env` file in your project root with:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-url.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# App Environment
VITE_ENVIRONMENT=production
```

**Important**: Replace the placeholder values with your actual Supabase credentials!

### Step 4: Set Up Authentication Tables (Optional)
In your Supabase dashboard, go to **SQL Editor** and run this query to create user profiles:

```sql
-- Create profiles table
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  clinic_name TEXT,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  
  PRIMARY KEY (id)
);

-- Set up Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create policy for users to read and update their own profile
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Create function to handle user profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, clinic_name)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'clinic_name'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user registration
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
```

### Step 5: Configure Email Settings (Optional)
1. Go to **Authentication > Settings**
2. Configure your SMTP settings or use Supabase's default
3. Customize email templates if needed

### Step 6: Test Your Setup
1. Start your development server: `npm run dev`
2. The console should show: **"🔧 AyurSutra Development Mode"** if not connected, or no warnings if connected
3. Try signing up with a real email address
4. Check the **Authentication > Users** tab in Supabase to see if the user was created

## 📋 Project Features Enabled by Supabase

With Supabase connected, your AyurSutra application will have:

- ✅ **User Authentication**: Secure login/signup for clinic staff
- ✅ **User Profiles**: Store clinic information and user details
- ✅ **Email Verification**: Automatic email verification for new users
- ✅ **Password Recovery**: "Forgot password" functionality
- ✅ **Session Management**: Secure user sessions across devices

## 🎨 Current Project Structure

Your AyurSutra application includes:

### 🏠 **Landing Page Sections**:
1. **Navigation Bar** - Fixed header with smooth scrolling
2. **Hero Section** - Large calming spa background image
3. **Problem Section** - "Tired of Manual Management?"
4. **Features Section** - "Everything You Need in One Platform"
5. **How It Works** - 3-step process visualization
6. **Testimonials** - Social proof from practitioners
7. **Call-to-Action** - "Ready to Elevate Your Practice?"
8. **Footer** - Links and information

### 🎨 **Design System**:
- **Colors**: Earthy Ayurvedic tones (greens, warm oranges, creams)
- **Fonts**: Poppins (headings) and Inter (body text)
- **Style**: Clean, trustworthy, spa-like professional design
- **Responsive**: Perfect on desktop, tablet, and mobile

### 🔧 **Interactive Features**:
- **Login Modal** - Secure authentication popup
- **Demo Request Modal** - Lead capture form
- **Smooth Scrolling** - Navigation between sections
- **Mobile Menu** - Responsive navigation
- **Toast Notifications** - User feedback system

## 🚨 Troubleshooting

### Issue: "Demo Mode" message appears
- **Solution**: Make sure your `.env` file has valid Supabase credentials
- **Check**: Restart your development server after creating the `.env` file

### Issue: Authentication not working
- **Check**: Your Supabase project URL and anon key are correct
- **Verify**: The Site URL is configured in Supabase (should be `http://localhost:8080` for development)

### Issue: Email verification not working
- **Solution**: Configure SMTP settings in Supabase or use a real domain
- **Note**: Some email providers block localhost links

## 📞 Support

If you encounter any issues:
1. Check the browser console for detailed error messages
2. Verify your Supabase project is active and credentials are correct
3. Ensure your development server is running on the correct port (8080)

## 🎯 Next Steps After Setup

1. Customize the clinic information and branding
2. Add your own testimonials and images
3. Configure additional Supabase features (database tables for appointments, patients, etc.)
4. Deploy to production with environment variables

---

**Your AyurSutra application is now ready for authentic Ayurvedic clinic management! 🌿**