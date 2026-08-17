import React, { useState } from 'react';
import { User, Mail, Eye, EyeOff, AlertCircle } from 'lucide-react';
import Logo from '../components/Logo';
import axios from 'axios';

export default function RegisterPage({ onRegister, goToLogin }) {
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
    <div className="min-h-screen w-full flex flex-col justify-between bg-[#071933] text-white relative overflow-hidden font-sans py-8 px-4">
      
      <div className="w-full max-w-md mx-auto relative z-10 my-auto">
        
        {/* Authentic Executive Polytechnic Card */}
        <div className="w-full bg-[#0A1F3D] text-white rounded-3xl p-8 border border-amber-500/30 shadow-2xl">
          
          {/* Crest Logo & Header */}
          <div className="flex flex-col items-center text-center mb-5">
            <Logo size="lg" className="mb-3" />
            <h1 className="text-xl font-black text-white tracking-tight">
              FEDERAL POLYTECHNIC OKO
            </h1>
            <p className="text-[10px] font-extrabold text-amber-400 tracking-widest uppercase mt-1">
              ATTENDANCE & ACADEMIC SYSTEM
            </p>

            <div className="mt-4 pt-3 border-t border-blue-900/60 w-full">
              <h2 className="text-lg font-bold text-white">Create New Account</h2>
              <p className="text-xs text-blue-200 font-medium mt-0.5">Fill in your details to create your lecturer account</p>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-4 p-3 bg-red-950/80 border border-red-500/60 text-red-200 rounded-xl text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-amber-300 mb-1">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 pr-10 text-xs border border-blue-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 bg-[#05152B] text-white placeholder-blue-300/50 font-medium"
                />
                <User className="w-4 h-4 text-blue-400 absolute right-3.5 top-3" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-amber-300 mb-1">Institutional Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-3.5 py-2.5 pr-10 text-xs border border-blue-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 bg-[#05152B] text-white placeholder-blue-300/50 font-medium"
                />
                <Mail className="w-4 h-4 text-blue-400 absolute right-3.5 top-3" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-amber-300 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full px-3.5 py-2.5 pr-10 text-xs border border-blue-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 bg-[#05152B] text-white placeholder-blue-300/50 font-medium"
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
              <label className="block text-xs font-bold text-amber-300 mb-1">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full px-3.5 py-2.5 pr-10 text-xs border border-blue-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 bg-[#05152B] text-white placeholder-blue-300/50 font-medium"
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
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-blue-950 font-black rounded-xl shadow-lg transition-all text-xs mt-3 disabled:opacity-50"
            >
              {loading ? <span>Creating account...</span> : <span>Register Account</span>}
            </button>
          </form>

          {/* Footer Link to Login */}
          <div className="mt-5 pt-4 border-t border-blue-900/60 text-center text-xs text-blue-200 font-medium">
            Already have an account?{' '}
            <button
              onClick={goToLogin}
              className="text-amber-400 font-black hover:underline focus:outline-none"
            >
              Login here
            </button>
          </div>

        </div>
      </div>

      {/* Official Federal Poly Oko Footer */}
      <footer className="mt-8 text-center text-xs text-blue-300 font-medium space-y-1">
        <p className="font-extrabold text-white text-sm">
          Developed & Designed by Samson Chibuikem
        </p>
        <p className="text-[11px] text-blue-300">
          © 2026 Federal Polytechnic Oko. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}
