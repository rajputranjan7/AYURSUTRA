# 🌿 AyurSutra - Panchakarma Management Software

## Overview

**AyurSutra** is a modern, professional marketing and practitioner portal for Ayurvedic clinics. This single-page application serves as the gateway for Panchakarma clinic owners, Ayurvedic doctors, and therapists to learn about and access the AyurSutra management platform.

![AyurSutra Demo](https://img.shields.io/badge/Status-Ready%20for%20Production-green?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3.1-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue?style=for-the-badge&logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Ready-green?style=for-the-badge&logo=supabase)

## ✨ Features

### 🎨 **Modern Design System**
- **Ayurvedic-inspired color palette** (earthy greens, warm oranges, creams)
- **Professional spa-like aesthetic** with clean, trustworthy design
- **Fully responsive** - perfect on desktop, tablet, and mobile
- **Custom fonts**: Poppins (headings) + Inter (body text)

### 📱 **Complete Landing Page**
1. **Fixed Navigation** with smooth scrolling
2. **Hero Section** with calming spa background image
3. **Problem Section** - "Tired of Manual Management?"
4. **Features Section** - Core platform capabilities
5. **How It Works** - 3-step process visualization  
6. **Testimonials** - Social proof from practitioners
7. **Call-to-Action** - Demo request functionality
8. **Footer** with links and information

### 🔐 **Authentication System**
- **MongoDB Atlas + App Services** for secure user management
- **Alternative Supabase Support** for flexibility
- **Login/Signup Modals** with form validation
- **Demo Request Forms** for lead capture
- **Development Mode** with graceful fallbacks

### 🛠️ **Technical Stack**
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** with custom Ayurvedic design system
- **MongoDB Atlas** with App Services for authentication and database
- **Realm Web SDK** for MongoDB integration
- **Radix UI** components for accessibility
- **React Query** for data management

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+** and npm installed
- **MongoDB Atlas account** (free tier available)

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up MongoDB Atlas (Required for Authentication)

#### Option A: Full Setup (Recommended)
1. Create account at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create cluster and App Services
3. Copy `.env.example` to `.env`
4. Add your App ID:
```env
VITE_MONGODB_APP_ID=your-app-id-here
VITE_ENVIRONMENT=production
```

#### Option B: Demo Mode (Quick Preview)
- Skip the `.env` setup
- App runs in demo mode with authentication disabled
- All features work except login/signup

### 3. Start Development Server
```bash
npm run dev
```

Visit http://localhost:8080 to see your AyurSutra application!

## 📖 Detailed Setup Guides

- **[📘 MONGODB_SETUP.md](./MONGODB_SETUP.md)** - Complete MongoDB Atlas integration guide
- **[📘 SUPABASE_SETUP.md](./SUPABASE_SETUP.md)** - Alternative Supabase integration guide  
- **[🔧 FIXES_APPLIED.md](./FIXES_APPLIED.md)** - Technical fixes and improvements

## 🎯 Project Specifications Met

✅ **Modern & Professional Design** - Ayurvedic color scheme with spa-like aesthetics  
✅ **Fully Responsive** - Optimized for all device sizes  
✅ **Single-Page Layout** - Smooth scrolling navigation  
✅ **All Required Sections** - Navigation, Hero, Problems, Features, How It Works, Testimonials, CTA, Footer  
✅ **Authentication System** - Login/signup modals with Supabase  
✅ **Demo Request Forms** - Lead capture functionality  
✅ **Professional Typography** - Poppins + Inter font pairing  
✅ **Interactive Elements** - Hover effects, animations, mobile menu  

## 🛡️ Production Ready Features

- **Error Boundary Protection** - Graceful error handling
- **Loading States** - Proper user feedback during actions
- **Form Validation** - Client-side validation with helpful messages
- **Toast Notifications** - User feedback system
- **SEO Optimized** - Proper meta tags and semantic HTML
- **Accessibility** - WCAG compliant with Radix UI components

## 📁 Project Structure

```
src/
├── components/         # UI components
│   ├── ui/            # Reusable UI components (buttons, forms, etc.)
│   └── AyurSutraLanding.tsx  # Main landing page component
├── hooks/             # React hooks
│   ├── useAuth.tsx    # Authentication logic
│   └── use-toast.ts   # Toast notification system
├── lib/               # Utilities and configurations
│   ├── supabase.ts    # Supabase client setup
│   └── utils.ts       # Helper functions
├── pages/             # Page components
└── assets/            # Static assets
```

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🎨 Customization

### Colors
The Ayurvedic color system is defined in `src/index.css`:
- `--primary`: Deep Forest Green
- `--ayur-sage`: Healing Sage
- `--ayur-gold`: Warm Golden
- `--ayur-saffron`: Rich Saffron

### Content
Main content is in `src/components/AyurSutraLanding.tsx`. Update:
- Hero headlines and descriptions
- Feature descriptions
- Testimonials
- Contact information

### Images
- **Hero Background**: Currently uses Unsplash spa image
- **Add your own**: Replace the URL in the hero section
- **Testimonial Photos**: Add client photos to enhance credibility

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on git push

### Other Platforms
- **Netlify**: Add environment variables in build settings
- **AWS/Cloudflare**: Configure build process and environment

## 🤝 Support & Development

### Current Status
- ✅ **Fully Functional** - All core features implemented
- ✅ **Production Ready** - Comprehensive error handling
- ✅ **Well Documented** - Complete setup guides
- ✅ **Mobile Optimized** - Perfect responsive design

### Need Help?
1. Check the console for helpful development messages
2. Review the setup guides in this repository
3. Ensure Node.js 18+ and npm are properly installed
4. Verify Supabase credentials if using authentication

---

**Transform your Panchakarma clinic with AyurSutra - Where ancient wisdom meets modern technology! 🌿✨**
