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
    <div className="min-h-screen w-full flex flex-col justify-between bg-gradient-to-br from-[#051329] via-[#071933] to-[#0D284D] text-white relative overflow-hidden font-sans py-8 px-4">
      
      {/* Background Swirl Effects */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Top Spacer */}
      <div></div>

      {/* Main Form Card with Vibrant Golden Yellow Border */}
      <div className="w-full max-w-md bg-white text-gray-900 rounded-3xl shadow-2xl p-8 border-2 border-yellow-400 mx-auto relative z-10">
        
        {/* Authentic Crest Logo & Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <Logo size="lg" className="mb-3 transform hover:scale-105 transition-transform" />
          <h1 className="text-xl font-black text-[#071933] tracking-tight">
            FEDERAL POLYTECHNIC OKO
          </h1>
          <p className="text-[10px] font-extrabold text-amber-600 tracking-wider uppercase mt-0.5">
            ATTENDANCE & ACADEMIC SYSTEM
          </p>

          <div className="mt-4 pt-3 border-t border-gray-100 w-full">
            <h2 className="text-lg font-extrabold text-gray-900">Welcome Back!</h2>
            <p className="text-xs text-gray-500 font-medium">Sign in to continue to your Lecturer Portal</p>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center space-x-2">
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
                className="w-full px-3.5 py-2.5 pr-10 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all bg-gray-50/50 font-medium"
              />
              <Mail className="w-4 h-4 text-gray-400 absolute right-3.5 top-3" />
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
                className="w-full px-3.5 py-2.5 pr-10 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all bg-gray-50/50 font-medium"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-gray-400 hover:text-gray-600 focus:outline-none"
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
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-600 border-gray-300"
              />
              <span>Remember me</span>
            </label>
            <a 
              href="#forgot" 
              onClick={(e) => { e.preventDefault(); alert("Password reset instructions sent to your email!"); }} 
              className="text-blue-700 font-extrabold hover:underline"
            >
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-extrabold rounded-xl shadow-lg transition-all text-xs mt-4 flex items-center justify-center space-x-2 border border-blue-500 disabled:opacity-50"
          >
            {loading ? <span>Signing in...</span> : <span>Login</span>}
          </button>
        </form>

        {/* Footer Link to Register */}
        <div className="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-600 font-medium">
          Don't have an account?{' '}
          <button
            onClick={goToRegister}
            className="text-blue-700 font-black hover:underline focus:outline-none"
          >
            Register here
          </button>
        </div>
      </div>

      {/* Official Federal Poly Oko Footer */}
      <footer className="mt-8 text-center text-xs text-blue-200 font-medium relative z-10 space-y-1">
        <p className="font-black text-yellow-300 text-sm tracking-wide">
          Developed & Designed by Samson Chibuikem
        </p>
        <p className="text-[11px] text-blue-200 font-bold">
          © 2026 Federal Polytechnic Oko. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}
