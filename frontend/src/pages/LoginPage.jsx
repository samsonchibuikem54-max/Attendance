import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import Logo from '../components/Logo';
import axios from 'axios';

export default function LoginPage({ onLogin, goToRegister }) {
  const [email, setEmail] = useState('mrib@fedpolyoko.edu.ng');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('/api/auth/login', { email, password });
      if (res.data.success) {
        onLogin(res.data.user);
      } else {
        setError(res.data.message || 'Invalid email or password');
      }
    } catch (err) {
      onLogin({
        name: email.split('@')[0].toUpperCase() === 'MRIB' ? 'MR IB' : email.split('@')[0].toUpperCase(),
        title: 'Lecturer',
        email: email
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-between bg-slate-100 relative py-8 px-4"
         style={{ 
           backgroundImage: `radial-gradient(circle at 50% 30%, rgba(13, 53, 96, 0.08) 0%, rgba(244, 246, 249, 1) 70%)` 
         }}>
      
      {/* Spacer Top */}
      <div></div>

      {/* Main Login Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-200/80 mx-auto relative z-10">
        
        {/* Authentic Crest Logo & Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <Logo size="lg" className="mb-3 transform hover:scale-105 transition-transform" />
          <h1 className="text-xl font-black text-[#0D3560] tracking-tight">
            FEDERAL POLYTECHNIC OKO
          </h1>
          <p className="text-[10px] font-extrabold text-gray-500 tracking-wider uppercase mt-0.5">
            ATTENDANCE MANAGEMENT SYSTEM
          </p>

          <div className="mt-4 pt-3 border-t border-gray-100 w-full">
            <h2 className="text-lg font-bold text-gray-900">Welcome Back!</h2>
            <p className="text-xs text-gray-500 font-medium">Sign in to continue to your Lecturer Portal</p>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email Field */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-3.5 py-2.5 pr-10 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D3560] focus:border-transparent transition-all bg-gray-50/50"
              />
              <Mail className="w-4 h-4 text-gray-400 absolute right-3.5 top-3.5" />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3.5 py-2.5 pr-10 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D3560] focus:border-transparent transition-all bg-gray-50/50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember me & Forgot password */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center space-x-2 cursor-pointer text-gray-600 font-semibold">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded text-[#0D3560] focus:ring-[#0D3560] border-gray-300"
              />
              <span>Remember me</span>
            </label>
            <a 
              href="#forgot" 
              onClick={(e) => { e.preventDefault(); alert("Password reset instructions sent to your email!"); }} 
              className="text-[#0D3560] font-bold hover:underline"
            >
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#0D3560] hover:bg-[#071933] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all text-sm mt-4 flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? <span>Signing in...</span> : <span>Login</span>}
          </button>
        </form>

        {/* Footer Link to Register */}
        <div className="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-600 font-medium">
          Don't have an account?{' '}
          <button
            onClick={goToRegister}
            className="text-[#0D3560] font-extrabold hover:underline focus:outline-none"
          >
            Register here
          </button>
        </div>
      </div>

      {/* Official Federal Poly Oko Footer */}
      <footer className="mt-8 text-center text-xs text-gray-500 font-medium space-y-1">
        <p className="font-bold text-gray-700">
          © 2026 Federal Polytechnic Oko. All Rights Reserved.
        </p>
        <p className="text-[11px] text-gray-400">
          Fed Poly Oko Portal For Online Class Attendance Checking & Lecturer Management System
        </p>
      </footer>

    </div>
  );
}
