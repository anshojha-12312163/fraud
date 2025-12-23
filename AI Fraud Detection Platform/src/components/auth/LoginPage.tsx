import { useState } from 'react';
import { Mail, Lock, Github, Chrome, Shield, AlertCircle, Eye, EyeOff, Sparkles, Phone, ArrowLeft } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string, password: string) => void;
  darkMode: boolean;
}

export function LoginPage({ onLogin, darkMode }: LoginPageProps) {
  const [loginMethod, setLoginMethod] = useState<'email' | 'otp'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      onLogin(email, password);
      setIsLoading(false);
    }, 1000);
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!phoneNumber || phoneNumber.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    setIsLoading(true);
    // Simulate sending OTP
    setTimeout(() => {
      setOtpSent(true);
      setIsLoading(false);
      setCountdown(60);
      // Start countdown
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 1000);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }

    // Auto-submit when all filled
    if (newOtp.every(digit => digit !== '') && index === 5) {
      handleVerifyOTP(newOtp.join(''));
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerifyOTP = async (otpCode: string) => {
    setIsLoading(true);
    setError('');

    // Simulate OTP verification
    setTimeout(() => {
      if (otpCode === '123456' || otpCode.length === 6) {
        onLogin(phoneNumber, 'otp');
      } else {
        setError('Invalid OTP. Please try again.');
        setOtp(['', '', '', '', '', '']);
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleResendOTP = () => {
    setCountdown(60);
    setOtp(['', '', '', '', '', '']);
    setError('');
    
    // Simulate resending OTP
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleOAuthLogin = (provider: string) => {
    setError('');
    setIsLoading(true);
    // Simulate OAuth flow
    setTimeout(() => {
      onLogin(`demo@${provider}.com`, 'oauth');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Login Form */}
      <div className={`w-full lg:w-1/2 flex items-center justify-center p-8 ${
        darkMode ? 'bg-dark-bg' : 'bg-white'
      }`}>
        <div className="w-full max-w-md space-y-8 animate-fadeIn">
          {/* Logo & Title */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 mb-4 shadow-lg shadow-primary-500/50">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className={`text-gradient ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
              FraudGuard AI
            </h1>
            <p className={`mt-2 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              Enterprise Fraud Detection Platform
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className={`flex items-center gap-2 p-4 rounded-lg ${
              darkMode ? 'bg-red-900/20 border border-red-500/50' : 'bg-red-50 border border-red-200'
            }`}>
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span className="text-red-600">{error}</span>
            </div>
          )}

          {/* Login Method Toggle */}
          <div className={`p-1 rounded-lg flex gap-1 ${
            darkMode ? 'bg-dark-surface' : 'bg-gray-100'
          }`}>
            <button
              type="button"
              onClick={() => {
                setLoginMethod('email');
                setOtpSent(false);
                setError('');
              }}
              className={`flex-1 py-2 px-4 rounded-lg transition flex items-center justify-center gap-2 ${
                loginMethod === 'email'
                  ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white shadow-lg'
                  : darkMode ? 'text-dark-text-secondary hover:text-dark-text' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Mail className="w-4 h-4" />
              Email
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginMethod('otp');
                setError('');
              }}
              className={`flex-1 py-2 px-4 rounded-lg transition flex items-center justify-center gap-2 ${
                loginMethod === 'otp'
                  ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white shadow-lg'
                  : darkMode ? 'text-dark-text-secondary hover:text-dark-text' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Phone className="w-4 h-4" />
              OTP
            </button>
          </div>

          {/* Email Login Form */}
          {loginMethod === 'email' && (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div>
                <label htmlFor="email" className={`block mb-2 ${
                  darkMode ? 'text-dark-text' : 'text-light-text'
                }`}>
                  Email Address
                </label>
                <div className="relative">
                  <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
                    darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'
                  }`} />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@company.com"
                    className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                      darkMode 
                        ? 'bg-dark-surface border-dark-border text-dark-text placeholder-dark-text-secondary focus:border-primary-500' 
                        : 'bg-white border-light-border text-light-text placeholder-light-text-secondary focus:border-primary-500'
                    } focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition`}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label htmlFor="password" className={`block mb-2 ${
                  darkMode ? 'text-dark-text' : 'text-light-text'
                }`}>
                  Password
                </label>
                <div className="relative">
                  <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
                    darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'
                  }`} />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-12 py-3 rounded-lg border ${
                      darkMode 
                        ? 'bg-dark-surface border-dark-border text-dark-text placeholder-dark-text-secondary focus:border-primary-500' 
                        : 'bg-white border-light-border text-light-text placeholder-light-text-secondary focus:border-primary-500'
                    } focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 ${
                      darkMode ? 'text-dark-text-secondary hover:text-dark-text' : 'text-light-text-secondary hover:text-light-text'
                    } transition`}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
                    Remember me
                  </span>
                </label>
                <a href="#" className="text-primary-600 hover:text-primary-700 transition">
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-primary-600 to-purple-600 text-white hover:from-primary-700 hover:to-purple-700 transition shadow-lg shadow-primary-500/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5" />
                    Sign In Securely
                  </>
                )}
              </button>
            </form>
          )}

          {/* OTP Login Form */}
          {loginMethod === 'otp' && !otpSent && (
            <form onSubmit={handleSendOTP} className="space-y-6">
              {/* Phone Number Input */}
              <div>
                <label htmlFor="phone" className={`block mb-2 ${
                  darkMode ? 'text-dark-text' : 'text-light-text'
                }`}>
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
                    darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'
                  }`} />
                  <input
                    id="phone"
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    placeholder="+1 (555) 000-0000"
                    maxLength={10}
                    className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                      darkMode 
                        ? 'bg-dark-surface border-dark-border text-dark-text placeholder-dark-text-secondary focus:border-primary-500' 
                        : 'bg-white border-light-border text-light-text placeholder-light-text-secondary focus:border-primary-500'
                    } focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition`}
                  />
                </div>
                <p className={`text-xs mt-2 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                  We'll send you a 6-digit verification code
                </p>
              </div>

              {/* Send OTP Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-primary-600 to-purple-600 text-white hover:from-primary-700 hover:to-purple-700 transition shadow-lg shadow-primary-500/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  <>
                    <Phone className="w-5 h-5" />
                    Send OTP
                  </>
                )}
              </button>
            </form>
          )}

          {/* OTP Verification */}
          {loginMethod === 'otp' && otpSent && (
            <div className="space-y-6">
              {/* Back Button */}
              <button
                onClick={() => {
                  setOtpSent(false);
                  setOtp(['', '', '', '', '', '']);
                  setCountdown(0);
                }}
                className={`flex items-center gap-2 text-sm ${
                  darkMode ? 'text-dark-text-secondary hover:text-dark-text' : 'text-light-text-secondary hover:text-light-text'
                } transition`}
              >
                <ArrowLeft className="w-4 h-4" />
                Change phone number
              </button>

              {/* OTP Sent Message */}
              <div className={`p-4 rounded-lg ${
                darkMode ? 'bg-primary-900/20 border border-primary-500/30' : 'bg-primary-50 border border-primary-200'
              }`}>
                <p className={`text-sm ${darkMode ? 'text-primary-300' : 'text-primary-700'}`}>
                  We've sent a 6-digit code to
                </p>
                <p className={`font-medium mt-1 ${darkMode ? 'text-primary-200' : 'text-primary-900'}`}>
                  {phoneNumber.replace(/(\d{3})(\d{3})(\d{4})/, '+1 ($1) $2-$3')}
                </p>
              </div>

              {/* OTP Input */}
              <div>
                <label className={`block mb-3 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                  Enter Verification Code
                </label>
                <div className="flex gap-2 justify-between">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      className={`w-12 h-14 text-center text-2xl rounded-lg border ${
                        darkMode 
                          ? 'bg-dark-surface border-dark-border text-dark-text focus:border-primary-500' 
                          : 'bg-white border-light-border text-light-text focus:border-primary-500'
                      } focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition`}
                    />
                  ))}
                </div>
              </div>

              {/* Resend OTP */}
              <div className="text-center">
                {countdown > 0 ? (
                  <p className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
                    Resend code in <span className="text-primary-600 font-medium">{countdown}s</span>
                  </p>
                ) : (
                  <button
                    onClick={handleResendOTP}
                    className="text-primary-600 hover:text-primary-700 font-medium transition"
                  >
                    Resend OTP
                  </button>
                )}
              </div>

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex items-center justify-center gap-2 text-primary-600">
                  <div className="w-5 h-5 border-2 border-primary-600/30 border-t-primary-600 rounded-full animate-spin" />
                  Verifying OTP...
                </div>
              )}
            </div>
          )}

          {/* Divider */}
          <div className="relative">
            <div className={`absolute inset-0 flex items-center ${
              darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'
            }`}>
              <div className={`w-full border-t ${darkMode ? 'border-dark-border' : 'border-light-border'}`} />
            </div>
            <div className="relative flex justify-center">
              <span className={`px-4 ${darkMode ? 'bg-dark-bg text-dark-text-secondary' : 'bg-white text-light-text-secondary'}`}>
                Or continue with
              </span>
            </div>
          </div>

          {/* OAuth Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleOAuthLogin('google')}
              disabled={isLoading}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg border ${
                darkMode 
                  ? 'bg-dark-surface border-dark-border hover:bg-dark-surface-hover text-dark-text' 
                  : 'bg-white border-light-border hover:bg-light-surface-hover text-light-text'
              } transition disabled:opacity-50`}
            >
              <Chrome className="w-5 h-5" />
              Google
            </button>
            <button
              onClick={() => handleOAuthLogin('github')}
              disabled={isLoading}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg border ${
                darkMode 
                  ? 'bg-dark-surface border-dark-border hover:bg-dark-surface-hover text-dark-text' 
                  : 'bg-white border-light-border hover:bg-light-surface-hover text-light-text'
              } transition disabled:opacity-50`}
            >
              <Github className="w-5 h-5" />
              GitHub
            </button>
          </div>

          {/* Security Badges */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <div className="flex items-center gap-2">
              <Shield className={`w-4 h-4 ${darkMode ? 'text-success-500' : 'text-success-600'}`} />
              <span className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                256-bit Encryption
              </span>
            </div>
            <div className={`w-px h-4 ${darkMode ? 'bg-dark-border' : 'bg-light-border'}`} />
            <div className="flex items-center gap-2">
              <Sparkles className={`w-4 h-4 ${darkMode ? 'text-primary-500' : 'text-primary-600'}`} />
              <span className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                SOC 2 Compliant
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Background */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary-600 via-purple-600 to-teal-600">
        {/* Animated Background Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center p-12 text-white">
          <div className="max-w-lg text-center space-y-6">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-lg mb-6">
              <Shield className="w-12 h-12" />
            </div>
            <h2>
              AI-Powered Fraud Detection
            </h2>
            <p className="text-xl text-white/90">
              Protect your business with real-time transaction monitoring, 
              anomaly detection, and intelligent risk scoring.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
                <div className="text-3xl">99.5%</div>
                <div className="text-sm text-white/80">Accuracy</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
                <div className="text-3xl">$2.4M</div>
                <div className="text-sm text-white/80">Loss Prevented</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
                <div className="text-3xl">&lt;100ms</div>
                <div className="text-sm text-white/80">Response</div>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-6 pt-8 text-sm text-white/80">
              <span>✓ ISO 27001 Certified</span>
              <span>✓ PCI DSS Compliant</span>
              <span>✓ GDPR Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}