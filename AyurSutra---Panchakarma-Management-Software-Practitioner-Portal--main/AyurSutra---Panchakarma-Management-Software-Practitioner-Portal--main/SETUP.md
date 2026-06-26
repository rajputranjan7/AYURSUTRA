# AyurSutra - Panchakarma Management Software

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Environment Variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=https://your-project-url.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## Environment Setup

### Supabase Configuration
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings > API
4. Copy your Project URL and anon/public key
5. Update your `.env` file

### Development Mode
The app will run in development mode with placeholder Supabase credentials if you haven't set up the real ones yet. You'll see a warning in the console, but the app will still work for demo purposes.

## Features Fixed
- ✅ Fixed white screen issue
- ✅ Added proper environment variable handling
- ✅ Fixed missing hero image with gradient background
- ✅ Added development mode fallback for Supabase
- ✅ Created proper error handling

## Next Steps
1. Set up your Supabase database
2. Configure authentication
3. Add your own hero image to replace the gradient (optional)
4. Customize the styling and content

## Troubleshooting

**White screen issue**: Make sure all dependencies are installed with `npm install`

**Supabase errors**: The app works in development mode without real Supabase credentials

**Build issues**: Check that all TypeScript errors are resolved with `npm run build`