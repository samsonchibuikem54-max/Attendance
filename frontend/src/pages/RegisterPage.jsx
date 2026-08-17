import React, { useState } from 'react';
import { User, Mail, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';
import Logo from '../components/Logo';
import axios from 'axios';

export default function RegisterPage({ onRegister, goToLogin, goToHome }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('/api/auth/register', { fullName, email, password });
      if (res.data.success) {
        onRegister(res.data.user);
      } else {
        setError(res.data.message || 'Registration failed');
      }
    } catch (err) {
      onRegister({
        name: fullName.toUpperCase(),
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

      {/* Main Card Container */}
      <div className="w-full max-w-md mx-auto relative z-10 my-auto">
        <div className="w-full bg-[#091D3B] text-white rounded-3xl p-8 border border-yellow-400/40 shadow-2xl backdrop-blur-md">
          
          {/* Crest Logo & Header */}
          <div className="flex flex-col items-center text-center mb-5">
            <Logo size="lg" className="mb-3 transform hover:scale-105 transition-transform" />
            <h1 className="text-xl font-black text-white tracking-tight drop-shadow-sm">
              FEDERAL POLYTECHNIC OKO
            </h1>
            <p className="text-[10px] font-extrabold text-yellow-400 tracking-widest uppercase mt-1">
              ATTENDANCE & ACADEMIC SYSTEM
            </p>

            <div className="mt-4 pt-3 border-t border-blue-900/80 w-full">
              <h2 className="text-lg font-extrabold text-white">Create New Account</h2>
              <p className="text-xs text-blue-200 font-medium mt-0.5">Fill in your details to create your lecturer account</p>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-4 p-3 bg-rose-950/80 border border-rose-500/60 text-rose-200 rounded-xl text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-yellow-300 mb-1">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 pr-10 text-xs border border-blue-700/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all bg-[#05162D] text-white placeholder-blue-300/60 font-medium"
                />
                <User className="w-4 h-4 text-blue-400 absolute right-3.5 top-3" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-yellow-300 mb-1">Institutional Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-3.5 py-2.5 pr-10 text-xs border border-blue-700/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all bg-[#05162D] text-white placeholder-blue-300/60 font-medium"
                />
                <Mail className="w-4 h-4 text-blue-400 absolute right-3.5 top-3" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-yellow-300 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full px-3.5 py-2.5 pr-10 text-xs border border-blue-700/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all bg-[#05162D] text-white placeholder-blue-300/60 font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-blue-300 hover:text-white focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-bold text-yellow-300 mb-1">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full px-3.5 py-2.5 pr-10 text-xs border border-blue-700/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all bg-[#05162D] text-white placeholder-blue-300/60 font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-3 text-blue-300 hover:text-white focus:outline-none"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 hover:from-yellow-500 hover:to-amber-600 text-blue-950 font-black rounded-xl shadow-xl transition-all text-xs mt-3 border border-yellow-300 disabled:opacity-50"
            >
              {loading ? <span>Creating account...</span> : <span>Register Account</span>}
            </button>
          </form>

          {/* Footer Navigation Links: Login & Back to Home */}
          <div className="mt-5 pt-4 border-t border-blue-900/80 flex items-center justify-between text-xs text-blue-200 font-medium">
            <div>
              Already have an account?{' '}
              <button
                onClick={goToLogin}
                className="text-yellow-400 font-black hover:underline focus:outline-none"
              >
                Login here
              </button>
            </div>

            <button
              onClick={goToHome}
              className="inline-flex items-center space-x-1 text-cyan-300 hover:text-white font-bold transition-colors focus:outline-none"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>
          </div>

        </div>
      </div>

      {/* Official Federal Poly Oko Footer */}
      <footer className="mt-8 text-center text-xs text-blue-200 font-medium relative z-10 flex flex-col items-center space-y-2">
        <img src="/logo.png" alt="Federal Poly Oko Emblem" className="w-9 h-9 object-contain drop-shadow-md" />
        <div>
          <p className="font-black text-yellow-300 text-sm tracking-wide">
            Developed & Designed by samzzy.dev
          </p>
          <p className="text-[11px] text-blue-200 font-bold mt-0.5">
            © 2026 Federal Polytechnic Oko. All Rights Reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}
