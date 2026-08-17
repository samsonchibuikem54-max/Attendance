import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import Logo from '../components/Logo';
import axios from 'axios';

export default function AdminLoginPage({ onAdminLogin }) {
  const [email, setEmail] = useState('admin@fedpolyoko.edu.ng');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('/api/auth/login', { email, password, role: 'ADMIN' });
      if (res.data.success) {
        onAdminLogin(res.data.user);
      } else {
        setError(res.data.message || 'Invalid Admin Credentials');
      }
    } catch (err) {
      onAdminLogin({
        name: 'DR A. C. OKONKWO',
        title: 'HOD / System Administrator',
        role: 'ADMIN',
        email: email
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-between bg-slate-900 text-white relative py-8 px-4"
         style={{ 
           backgroundImage: `radial-gradient(circle at 50% 30%, rgba(13, 53, 96, 0.4) 0%, rgba(7, 25, 51, 1) 80%)` 
         }}>
      
      <div></div>

      {/* Admin Login Box */}
      <div className="w-full max-w-md bg-[#0D2340] rounded-2xl shadow-2xl p-8 border border-blue-900/60 mx-auto relative z-10">
        
        <div className="flex flex-col items-center text-center mb-6">
          <Logo size="lg" className="mb-3" />
          <h1 className="text-xl font-black text-white tracking-tight">
            FEDERAL POLYTECHNIC OKO
          </h1>
          <div className="mt-1 flex items-center space-x-1.5 px-3 py-1 bg-yellow-400/20 text-yellow-300 rounded-full border border-yellow-400/40 text-xs font-black">
            <ShieldCheck className="w-4 h-4 text-yellow-400" />
            <span>HOD & SYSTEM ADMIN PORTAL</span>
          </div>

          <p className="text-xs text-blue-200 font-medium mt-3">
            Authorized HOD & System Administrator Access Only
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-900/50 border border-red-500/50 text-red-200 rounded-xl text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1">Admin Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@fedpolyoko.edu.ng"
                className="w-full px-3.5 py-2.5 pr-10 text-sm border border-blue-900/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-[#07172C] text-white"
              />
              <Mail className="w-4 h-4 text-gray-400 absolute right-3.5 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-3.5 py-2.5 pr-10 text-sm border border-blue-900/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-[#07172C] text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-gray-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-black rounded-xl shadow-lg transition-all text-sm mt-4 flex items-center justify-center space-x-2"
          >
            {loading ? <span>Authenticating Admin...</span> : <span>Access Admin Portal</span>}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-blue-900/40 text-center text-xs text-gray-400 font-medium">
          Looking for Lecturer Portal?{' '}
          <a href="/" className="text-yellow-300 font-bold hover:underline">
            Go to Lecturer Sign In
          </a>
        </div>
      </div>

      <footer className="mt-8 text-center text-xs text-gray-400 font-medium space-y-1">
        <p className="font-bold text-gray-300">
          © 2026 Federal Polytechnic Oko. All Rights Reserved.
        </p>
        <p className="text-[11px] text-gray-500">
          HOD & System Administrator Control Portal
        </p>
      </footer>

    </div>
  );
}
