import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/hooks/useMongoAuth';
import { useToast } from '@/hooks/use-toast';
import { LoaderCircle, Eye, EyeOff } from 'lucide-react';

// Icons component for consistent styling
const Icon = ({ name, className = "" }: { name: string, className?: string }) => {
  const iconMap: { [key: string]: string } = {
    calendar: "📅",
    bell: "🔔", 
    chart: "📊",
    alert: "⚠️",
    phone: "📞",
    user: "👤",
    clock: "⏰",
    heart: "💚",
    star: "⭐",
    checkmark: "✓",
    menu: "☰",
    close: "✕"
  };
  
  return <span className={`text-2xl ${className}`}>{iconMap[name] || "📍"}</span>;
};

const AyurSutraLanding = () => {
  const { user, signIn, signUp, signOut } = useAuth();
  const { toast } = useToast();
  
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Auth form states
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ 
    name: '', 
    clinicName: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginForm.email || !loginForm.password) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    const { error } = await signIn(loginForm.email, loginForm.password);
    
    if (error) {
      toast({
        title: "Sign In Failed",
        description: error.message,
        variant: "destructive"
      });
    } else {
      toast({
        title: "Welcome back!",
        description: "You have been successfully signed in."
      });
      setIsLoginOpen(false);
      setLoginForm({ email: '', password: '' });
    }
    setIsSubmitting(false);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!signupForm.name || !signupForm.email || !signupForm.password) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    if (signupForm.password !== signupForm.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match.",
        variant: "destructive"
      });
      return;
    }

    if (signupForm.password.length < 6) {
      toast({
        title: "Weak Password",
        description: "Password must be at least 6 characters long.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    const { error } = await signUp(
      signupForm.email, 
      signupForm.password, 
      signupForm.name, 
      signupForm.clinicName
    );
    
    if (error) {
      toast({
        title: "Sign Up Failed",
        description: error.message,
        variant: "destructive"
      });
    } else {
      toast({
        title: "Account Created!",
        description: "Please check your email to verify your account."
      });
      setIsSignupOpen(false);
      setSignupForm({ name: '', clinicName: '', email: '', password: '', confirmPassword: '' });
    }
    setIsSubmitting(false);
  };

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast({
        title: "Sign Out Failed",
        description: error.message,
        variant: "destructive"
      });
    } else {
      toast({
        title: "Signed Out",
        description: "You have been successfully signed out."
      });
    }
  };

  const switchToSignup = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(true);
  };

  const switchToLogin = () => {
    setIsSignupOpen(false);
    setIsLoginOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-earth">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-md shadow-soft z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold gradient-text">AyurSutra</h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <button onClick={() => scrollToSection('hero')} className="text-foreground hover:text-primary transition-smooth">
                  Home
                </button>
                <button onClick={() => scrollToSection('features')} className="text-foreground hover:text-primary transition-smooth">
                  Features
                </button>
                <button onClick={() => scrollToSection('how-it-works')} className="text-foreground hover:text-primary transition-smooth">
                  How It Works
                </button>
                <button onClick={() => scrollToSection('testimonials')} className="text-foreground hover:text-primary transition-smooth">
                  Testimonials
                </button>
                {!user ? (
                  <button onClick={() => setIsLoginOpen(true)} className="text-foreground hover:text-primary transition-smooth">
                    Login
                  </button>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">
                      Welcome, {user.name || user.email}
                    </span>
                    <button onClick={handleSignOut} className="text-foreground hover:text-primary transition-smooth">
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="hidden md:block">
              {!user ? (
                <Button onClick={() => setIsDemoOpen(true)} variant="secondary" className="btn-secondary">
                  Request Demo
                </Button>
              ) : (
                <Button onClick={() => setIsDemoOpen(true)} className="btn-primary">
                  Access Dashboard
                </Button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-foreground hover:text-primary focus:outline-none focus:text-primary"
              >
                <Icon name={isMobileMenuOpen ? "close" : "menu"} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background/98 backdrop-blur-md border-b border-border">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button onClick={() => scrollToSection('hero')} className="block w-full text-left px-3 py-2 text-foreground hover:text-primary">
                Home
              </button>
              <button onClick={() => scrollToSection('features')} className="block w-full text-left px-3 py-2 text-foreground hover:text-primary">
                Features
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left px-3 py-2 text-foreground hover:text-primary">
                How It Works
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left px-3 py-2 text-foreground hover:text-primary">
                Testimonials
              </button>
              {!user ? (
                <button onClick={() => setIsLoginOpen(true)} className="block w-full text-left px-3 py-2 text-foreground hover:text-primary">
                  Login
                </button>
              ) : (
                <div className="px-3 py-2">
                  <p className="text-sm text-muted-foreground mb-2">
                    Welcome, {user.name || user.email}
                  </p>
                  <button onClick={handleSignOut} className="text-foreground hover:text-primary">
                    Sign Out
                  </button>
                </div>
              )}
              <div className="px-3 py-2">
                {!user ? (
                  <Button onClick={() => setIsDemoOpen(true)} variant="secondary" className="btn-secondary w-full">
                    Request Demo
                  </Button>
                ) : (
                  <Button onClick={() => setIsDemoOpen(true)} className="btn-primary w-full">
                    Access Dashboard
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 pt-16">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `
              linear-gradient(135deg, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.3) 50%, rgba(0, 0, 0, 0.55) 100%), 
              url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'),
              linear-gradient(135deg, hsl(var(--ayur-forest-deep)) 0%, hsl(var(--primary)) 100%)
            `,
            backgroundSize: 'cover',
            backgroundPosition: 'center bottom',
            backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'fixed'
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Modernize Your <span className="text-ayur-gold">Panchakarma Clinic</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
            AyurSutra is the all-in-one software to automate scheduling, patient communication, and treatment tracking for your Ayurvedic practice.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button onClick={() => setIsDemoOpen(true)} size="lg" className="btn-cta text-lg px-12 py-4 text-white font-bold">
              🌿 Start Your Journey
            </Button>
            <Button variant="outline" size="lg" className="btn-outline-premium text-lg px-8 py-4">
              📺 Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="section-padding bg-background">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 gradient-text">
            Tired of Manual Management?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="ayur-card p-8 text-center">
              <Icon name="phone" className="mb-4" />
              <h3 className="text-xl font-semibold mb-4 text-primary">Inefficient Scheduling & Phone Calls</h3>
              <p className="text-muted-foreground">
                Endless phone calls, double bookings, and manual calendar management eating up your valuable time.
              </p>
            </div>
            <div className="ayur-card p-8 text-center">
              <Icon name="user" className="mb-4" />
              <h3 className="text-xl font-semibold mb-4 text-primary">Patient No-Shows & Confusion</h3>
              <p className="text-muted-foreground">
                Patients forget appointments or arrive unprepared, disrupting your carefully planned treatment schedules.
              </p>
            </div>
            <div className="ayur-card p-8 text-center">
              <Icon name="chart" className="mb-4" />
              <h3 className="text-xl font-semibold mb-4 text-primary">Inconsistent Treatment Quality</h3>
              <p className="text-muted-foreground">
                Difficulty tracking patient progress and ensuring consistent care across multiple sessions and therapists.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-padding bg-ayur-cream">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 gradient-text">
            Everything You Need in One Platform
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="ayur-card p-6 text-center">
              <Icon name="calendar" className="mb-4" />
              <h3 className="text-lg font-semibold mb-3 text-primary">Automated Scheduling</h3>
              <p className="text-sm text-muted-foreground">
                Drag-and-drop calendar to manage therapies and avoid double-booking with intelligent conflict detection.
              </p>
            </div>
            <div className="ayur-card p-6 text-center">
              <Icon name="bell" className="mb-4" />
              <h3 className="text-lg font-semibold mb-3 text-primary">Smart Notifications</h3>
              <p className="text-sm text-muted-foreground">
                Automatically send personalized pre/post-care instructions via SMS or Email to improve patient outcomes.
              </p>
            </div>
            <div className="ayur-card p-6 text-center">
              <Icon name="chart" className="mb-4" />
              <h3 className="text-lg font-semibold mb-3 text-primary">Patient Tracking</h3>
              <p className="text-sm text-muted-foreground">
                View patient progress dashboards and treatment history at a glance to optimize care plans.
              </p>
            </div>
            <div className="ayur-card p-6 text-center">
              <Icon name="alert" className="mb-4" />
              <h3 className="text-lg font-semibold mb-3 text-primary">Feedback Alerts</h3>
              <p className="text-sm text-muted-foreground">
                Get instant notifications if a patient reports an issue after their session for immediate follow-up.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 gradient-text">
            See How AyurSutra Transforms Care
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4 text-primary">Plan</h3>
              <p className="text-muted-foreground">
                Create a comprehensive digital treatment plan for your patient with customized therapy sequences and timelines.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-warm rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4 text-primary">Automate</h3>
              <p className="text-muted-foreground">
                Our system automatically sends schedules, reminders, and personalized precautions to keep patients informed and prepared.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4 text-primary">Track & Adjust</h3>
              <p className="text-muted-foreground">
                Monitor patient feedback and progress in real-time, adjusting treatment plans for optimal healing outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="section-padding bg-ayur-cream">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 gradient-text">
            Trusted by Clinics Worldwide
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="ayur-card p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                  AS
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Dr. Anika Sharma</h4>
                  <p className="text-sm text-muted-foreground">Director, Prakriti Ayurveda</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">
                "AyurSutra cut our admin time in half. Our patients are now more prepared and relaxed for their treatments."
              </p>
              <div className="flex mt-3">
                {[...Array(5)].map((_, i) => (
                  <Icon key={i} name="star" className="text-ayur-gold text-sm" />
                ))}
              </div>
            </div>
            <div className="ayur-card p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-warm rounded-full flex items-center justify-center text-white font-bold mr-4">
                  RP
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Dr. Rajesh Patel</h4>
                  <p className="text-sm text-muted-foreground">Founder, Wellness Ayurveda Center</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">
                "The automated patient communication has transformed our practice. No more missed appointments or confused patients."
              </p>
              <div className="flex mt-3">
                {[...Array(5)].map((_, i) => (
                  <Icon key={i} name="star" className="text-ayur-gold text-sm" />
                ))}
              </div>
            </div>
            <div className="ayur-card p-6 md:col-span-2 lg:col-span-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                  MG
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Dr. Meera Gupta</h4>
                  <p className="text-sm text-muted-foreground">Chief Therapist, Healing Springs Spa</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">
                "Our treatment outcomes have improved significantly since implementing AyurSutra's tracking system."
              </p>
              <div className="flex mt-3">
                {[...Array(5)].map((_, i) => (
                  <Icon key={i} name="star" className="text-ayur-gold text-sm" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding bg-gradient-hero text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Elevate Your Practice?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Join the modern era of Ayurvedic care and transform how you manage your clinic.
          </p>
          <Button onClick={() => setIsDemoOpen(true)} size="lg" className="btn-cta text-lg px-12 py-4 font-bold">
            ✨ Schedule Your Free Demo
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">AyurSutra</h3>
              <p className="text-primary-foreground/80 mb-4">
                Empowering Ayurvedic practitioners with modern technology to deliver exceptional patient care.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><button onClick={() => scrollToSection('features')}>Features</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')}>How It Works</button></li>
                <li><button onClick={() => scrollToSection('testimonials')}>Testimonials</button></li>
                <li><button onClick={() => setIsDemoOpen(true)}>Request Demo</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><a href="#" className="hover:text-white transition-smooth">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-smooth">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-smooth">Support</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
            <p>&copy; 2024 AyurSutra. All rights reserved. Transforming Ayurvedic care through technology.</p>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center gradient-text">Welcome Back</DialogTitle>
            <p className="text-center text-muted-foreground">
              Sign in to access your AyurSutra dashboard
            </p>
          </DialogHeader>
          <form onSubmit={handleSignIn} className="space-y-4 mt-4">
            <div>
              <Label htmlFor="loginEmail">Email Address *</Label>
              <Input 
                id="loginEmail" 
                type="email" 
                placeholder="Enter your email" 
                className="mt-1"
                value={loginForm.email}
                onChange={(e) => setLoginForm(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="loginPassword">Password *</Label>
              <div className="relative mt-1">
                <Input 
                  id="loginPassword" 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Enter your password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm text-muted-foreground">Remember me</span>
              </label>
              <a href="#" className="text-sm text-primary hover:underline">Forgot Password?</a>
            </div>
            <Button 
              type="submit" 
              className="w-full btn-primary" 
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </Button>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{' '}
                <button 
                  type="button"
                  onClick={switchToSignup}
                  className="text-primary hover:underline font-medium"
                >
                  Create one here
                </button>
              </p>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Signup Modal */}
      <Dialog open={isSignupOpen} onOpenChange={setIsSignupOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center gradient-text">Join AyurSutra</DialogTitle>
            <p className="text-center text-muted-foreground">
              Create your account and start modernizing your practice
            </p>
          </DialogHeader>
          <form onSubmit={handleSignUp} className="space-y-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="signupName">Full Name *</Label>
                <Input 
                  id="signupName" 
                  placeholder="Enter your full name"
                  className="mt-1"
                  value={signupForm.name}
                  onChange={(e) => setSignupForm(prev => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="signupClinicName">Clinic Name</Label>
                <Input 
                  id="signupClinicName" 
                  placeholder="Enter your clinic name"
                  className="mt-1"
                  value={signupForm.clinicName}
                  onChange={(e) => setSignupForm(prev => ({ ...prev, clinicName: e.target.value }))}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="signupEmail">Email Address *</Label>
              <Input 
                id="signupEmail" 
                type="email" 
                placeholder="Enter your email"
                className="mt-1"
                value={signupForm.email}
                onChange={(e) => setSignupForm(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="signupPassword">Password *</Label>
              <div className="relative mt-1">
                <Input 
                  id="signupPassword" 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Create a password (min. 6 characters)"
                  value={signupForm.password}
                  onChange={(e) => setSignupForm(prev => ({ ...prev, password: e.target.value }))}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <Label htmlFor="confirmPassword">Confirm Password *</Label>
              <div className="relative mt-1">
                <Input 
                  id="confirmPassword" 
                  type={showConfirmPassword ? "text" : "password"} 
                  placeholder="Confirm your password"
                  value={signupForm.confirmPassword}
                  onChange={(e) => setSignupForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div className="flex items-start">
              <input type="checkbox" className="mr-2 mt-1" required />
              <span className="text-sm text-muted-foreground">
                I agree to the{' '}
                <a href="#" className="text-primary hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-primary hover:underline">Privacy Policy</a>
              </span>
            </div>
            <Button 
              type="submit" 
              className="w-full btn-primary" 
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{' '}
                <button 
                  type="button"
                  onClick={switchToLogin}
                  className="text-primary hover:underline font-medium"
                >
                  Sign in here
                </button>
              </p>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Demo Request Modal */}
      <Dialog open={isDemoOpen} onOpenChange={setIsDemoOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center gradient-text">Request Your Free Demo</DialogTitle>
            <p className="text-center text-muted-foreground">
              See how AyurSutra can transform your practice in just 15 minutes.
            </p>
          </DialogHeader>
          <form className="space-y-4 mt-4">
            <div>
              <Label htmlFor="clinicName">Clinic Name</Label>
              <Input id="clinicName" placeholder="Enter your clinic name" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="yourName">Your Name</Label>
              <Input id="yourName" placeholder="Enter your full name" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="demoEmail">Email Address</Label>
              <Input id="demoEmail" type="email" placeholder="Enter your email" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="Enter your phone number" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="message">Tell us about your practice (optional)</Label>
              <Textarea id="message" placeholder="Number of therapists, monthly patients, current challenges..." className="mt-1" rows={3} />
            </div>
            <Button type="submit" className="w-full btn-primary">
              Schedule Demo
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AyurSutraLanding;