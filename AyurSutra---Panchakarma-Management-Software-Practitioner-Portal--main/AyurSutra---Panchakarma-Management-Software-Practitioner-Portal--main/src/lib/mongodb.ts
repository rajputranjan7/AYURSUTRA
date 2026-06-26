// MongoDB Realm Web SDK
import * as Realm from 'realm-web';

// Note: If you get import errors, run: npm install realm-web

// MongoDB Atlas App Services configuration
const REALM_APP_ID = import.meta.env.VITE_MONGODB_APP_ID;

// Check if we have valid MongoDB credentials
const hasValidCredentials = REALM_APP_ID && 
  !REALM_APP_ID.includes('placeholder') && 
  REALM_APP_ID.length > 10;

if (!hasValidCredentials) {
  console.warn('%c🔧 AyurSutra Development Mode - MongoDB', 'color: #10B981; font-weight: bold; font-size: 14px;');
  console.warn('To enable authentication and database access:');
  console.warn('1. Create a MongoDB Atlas cluster at https://cloud.mongodb.com');
  console.warn('2. Set up App Services (formerly Realm)');
  console.warn('3. Create a .env file with:');
  console.warn('   VITE_MONGODB_APP_ID=your-app-id-here');
  console.warn('4. Restart your development server');
}

// Create the app instance
const app = hasValidCredentials 
  ? new Realm.App({ id: REALM_APP_ID })
  : null; // No app in demo mode

// Mock functions for development mode
const createMockUser = () => ({
  id: 'demo-user-id',
  email: 'demo@ayursutra.com',
  name: 'Demo User',
  isLoggedIn: false,
});

export class MongoDBService {
  private app: Realm.App | null;
  private user: Realm.User | null = null;

  constructor() {
    this.app = app;
    if (!this.app) {
      console.log('🔧 AyurSutra running in MongoDB demo mode');
    }
  }

  // Get current user
  getCurrentUser() {
    if (!this.app) {
      return createMockUser();
    }
    return this.app.currentUser;
  }

  // Email/Password Registration
  async registerUser(email: string, password: string, userData: any) {
    if (!hasValidCredentials) {
      return { 
        error: { 
          message: 'Demo Mode: User registration requires MongoDB setup. Check console for instructions.',
          name: 'DemoModeError'
        }
      };
    }

    try {
      // Register the user
      await this.app.emailPasswordAuth.registerUser({ email, password });
      
      // Log them in immediately
      const credentials = Realm.Credentials.emailPassword(email, password);
      const user = await this.app.logIn(credentials);
      
      // Store additional user data
      if (user && user.mongoClient) {
        const mongodb = user.mongoClient("mongodb-atlas");
        const profiles = mongodb.db("ayursutra").collection("profiles");
        
        await profiles.insertOne({
          userId: user.id,
          email: email,
          fullName: userData.fullName,
          clinicName: userData.clinicName,
          phone: userData.phone,
          createdAt: new Date(),
          updatedAt: new Date()
        });
      }
      
      this.user = user;
      return { user, error: null };
    } catch (error: any) {
      return { 
        user: null, 
        error: { 
          message: error.message || 'Registration failed',
          name: 'RegistrationError'
        }
      };
    }
  }

  // Email/Password Login
  async loginUser(email: string, password: string) {
    if (!hasValidCredentials) {
      return { 
        error: { 
          message: 'Demo Mode: Authentication requires MongoDB setup. Check console for instructions.',
          name: 'DemoModeError'
        }
      };
    }

    try {
      const credentials = Realm.Credentials.emailPassword(email, password);
      const user = await this.app.logIn(credentials);
      this.user = user;
      return { user, error: null };
    } catch (error: any) {
      return { 
        user: null, 
        error: { 
          message: error.message || 'Login failed',
          name: 'LoginError'
        }
      };
    }
  }

  // Logout
  async logoutUser() {
    if (!hasValidCredentials || !this.user) {
      return { error: null };
    }

    try {
      await this.user.logOut();
      this.user = null;
      return { error: null };
    } catch (error: any) {
      return { 
        error: { 
          message: error.message || 'Logout failed',
          name: 'LogoutError'
        }
      };
    }
  }

  // Reset Password
  async resetPassword(email: string) {
    if (!hasValidCredentials) {
      return { 
        error: { 
          message: 'Demo Mode: Password reset requires MongoDB setup.',
          name: 'DemoModeError'
        }
      };
    }

    try {
      await this.app.emailPasswordAuth.sendResetPasswordEmail({ email });
      return { error: null };
    } catch (error: any) {
      return { 
        error: { 
          message: error.message || 'Password reset failed',
          name: 'ResetPasswordError'
        }
      };
    }
  }

  // Get user profile from database
  async getUserProfile(userId: string) {
    if (!this.app || !this.user) {
      return { 
        profile: null,
        error: { message: 'User not authenticated', name: 'AuthError' }
      };
    }

    try {
      const mongodb = this.user.mongoClient("mongodb-atlas");
      const profiles = mongodb.db("ayursutra").collection("profiles");
      const profile = await profiles.findOne({ userId });
      return { profile, error: null };
    } catch (error: any) {
      return { 
        profile: null,
        error: { 
          message: error.message || 'Failed to fetch profile',
          name: 'DatabaseError'
        }
      };
    }
  }

  // Update user profile
  async updateUserProfile(userId: string, profileData: any) {
    if (!this.app || !this.user) {
      return { 
        error: { message: 'User not authenticated', name: 'AuthError' }
      };
    }

    try {
      const mongodb = this.user.mongoClient("mongodb-atlas");
      const profiles = mongodb.db("ayursutra").collection("profiles");
      
      await profiles.updateOne(
        { userId },
        { 
          $set: { 
            ...profileData, 
            updatedAt: new Date() 
          }
        }
      );
      
      return { error: null };
    } catch (error: any) {
      return { 
        error: { 
          message: error.message || 'Failed to update profile',
          name: 'DatabaseError'
        }
      };
    }
  }

  // Check authentication status
  isAuthenticated() {
    if (!hasValidCredentials) return false;
    return !!this.user && this.user.isLoggedIn;
  }
}

// Export singleton instance
export const mongoService = new MongoDBService();
export const isProductionMode = hasValidCredentials;