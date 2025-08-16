// components/LoginPage.tsx
import React, { useState } from 'react'
import './LoginPage.css'
import Woman from "../assets/woman-in-white-dress.svg"

interface LoginPageProps {
  onLogin: (email: string, password: string) => { success: boolean; error?: string }
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Basic validation
    if (!email || !password) {
      setError('Please enter both email and password')
      setLoading(false)
      return
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email address')
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      setLoading(false)
      return
    }

    // Simulate API call delay
    setTimeout(() => {
      const result = onLogin(email, password)
      
      if (!result.success) {
        setError(result.error || 'Login failed')
      }
      
      setLoading(false)
    }, 1000) // 1 second delay to simulate API call
  }

  const handleGoogleLogin = () => {
    setLoading(true)
    // Simulate Google login with demo credentials
    setTimeout(() => {
      const result = onLogin('demo@google.com', 'password123')
      if (!result.success) {
        setError(result.error || 'Google login failed')
      }
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="login-container">
      {/* Left side - Login form */}
      <div className="login-form-section">
        <div className="login-form-wrapper">
          <div className="brand">
            <h1>Haaj-Good</h1>
          </div>
          
          <div className="welcome-text">
            <h2>Welcome Back,</h2>
            <p>Welcome Back, please enter your details.</p>
          </div>

          <button 
            className="google-login-btn" 
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            {loading ? 'Signing in...' : 'Log in with Google'}
          </button>

          <div className="divider">
            <span>or</span>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                disabled={loading}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                disabled={loading}
                required
              />
            </div>

            <div className="form-options">
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={loading}
                />
                <span className="checkmark"></span>
                Remember for 30 days
              </label>
              <a href="#" className="forgot-password">Forgot password</a>
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? (
                <span className="loading-spinner">
                  <svg width="20" height="20" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" opacity=".25"/>
                    <path fill="currentColor" d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z">
                      <animateTransform attributeName="transform" dur="0.75s" repeatCount="indefinite" type="rotate" values="0 12 12;360 12 12"/>
                    </path>
                  </svg>
                  Signing in...
                </span>
              ) : (
                'Log in'
              )}
            </button>
          </form>

          <div className="signup-link">
            <span>Don't have an account? </span>
            <a href="#">Sign up for free</a>
          </div>

          {/* Demo credentials info */}
          <div className="demo-info">
            <p><strong>Demo:</strong> Use any email and password (6+ chars)</p>
          </div>
        </div>
      </div>

      {/* Right side - Image */}
      <div className="image-section">
        <img src={Woman} alt="" />
      </div>
    </div>
  )
}

export default LoginPage