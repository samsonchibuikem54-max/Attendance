import React from 'react';
import { 
  LogIn, 
  UserPlus, 
  ShieldCheck, 
  CheckCircle2, 
  BookOpen, 
  Calendar as CalendarIcon, 
  Award, 
  Users, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import Logo from '../components/Logo';

export default function HomePage({ goToLogin, goToRegister, goToAdmin }) {
  return (
    <div className="min-h-screen w-full bg-[#071933] text-white flex flex-col justify-between relative overflow-hidden font-sans">
      
      {/* Background Radial Glow Effects */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Navigation Bar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between relative z-10 border-b border-blue-900/40">
        <div className="flex items-center space-x-3">
          <Logo size="md" />
          <div>
            <h1 className="font-extrabold text-sm sm:text-base tracking-wide text-white leading-snug">
              FEDERAL POLYTECHNIC OKO
            </h1>
            <p className="text-[10px] font-extrabold text-yellow-400 tracking-wider uppercase mt-0.5">
              ATTENDANCE & ACADEMIC MANAGEMENT SYSTEM
            </p>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={goToAdmin}
            className="hidden sm:flex items-center space-x-1.5 px-3.5 py-2 bg-yellow-400/10 hover:bg-yellow-400/20 text-yellow-300 border border-yellow-400/40 rounded-xl text-xs font-black transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-yellow-400" />
            <span>Admin Portal</span>
          </button>

          <button
            onClick={goToLogin}
            className="flex items-center space-x-1.5 px-4 py-2 bg-[#1657D9] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all shadow-md"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In</span>
          </button>

          <button
            onClick={goToRegister}
            className="hidden sm:flex items-center space-x-1.5 px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-blue-950 rounded-xl text-xs font-black transition-all shadow-md"
          >
            <UserPlus className="w-4 h-4" />
            <span>Register</span>
          </button>
        </div>
      </header>

      {/* Hero Welcome Section */}
      <main className="w-full max-w-5xl mx-auto px-6 py-12 text-center relative z-10 flex-1 flex flex-col justify-center items-center">
        
        {/* Smart Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-blue-900/60 border border-blue-700/60 rounded-full text-xs font-extrabold text-blue-200 shadow-inner mb-6 animate-pulse">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span>Official Fed Poly Oko Digital Attendance & Gradebook Portal</span>
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight max-w-4xl">
          Streamlined Class Attendance & Marks Management System
        </h2>

        <p className="mt-4 text-sm sm:text-base text-blue-200/90 max-w-2xl font-medium leading-relaxed">
          Designed specifically for Lecturers & Administrators at Federal Polytechnic Oko to take live class attendance, manage student rosters across ND1, ND2, HND1 & HND2, and record Continuous Assessment (CA) grades.
        </p>

        {/* Two Main Welcome Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
          <button
            onClick={goToLogin}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black rounded-2xl text-sm shadow-xl flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02]"
          >
            <LogIn className="w-5 h-5" />
            <span>Lecturer Sign In</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>

          <button
            onClick={goToRegister}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-blue-950 font-black rounded-2xl text-sm shadow-xl flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02]"
          >
            <UserPlus className="w-5 h-5" />
            <span>Register Account</span>
          </button>
        </div>

        {/* Feature Cards Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full text-left">
          
          <div className="bg-[#0D2340]/80 p-5 rounded-2xl border border-blue-900/60 shadow-lg backdrop-blur-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-600/30 text-blue-300 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="font-extrabold text-sm text-white">Live Attendance Sheet</h3>
            <p className="text-xs text-blue-200 mt-1 font-medium leading-normal">
              Mark student presence with single-click toggle controls during lectures.
            </p>
          </div>

          <div className="bg-[#0D2340]/80 p-5 rounded-2xl border border-blue-900/60 shadow-lg backdrop-blur-xs">
            <div className="w-10 h-10 rounded-xl bg-purple-600/30 text-purple-300 flex items-center justify-center mb-3">
              <Award className="w-5 h-5 text-yellow-400" />
            </div>
            <h3 className="font-extrabold text-sm text-white">Gradebook & Scores</h3>
            <p className="text-xs text-blue-200 mt-1 font-medium leading-normal">
              Record CA tests, attendance scores, and final exam marks with auto grading.
            </p>
          </div>

          <div className="bg-[#0D2340]/80 p-5 rounded-2xl border border-blue-900/60 shadow-lg backdrop-blur-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/30 text-emerald-300 flex items-center justify-center mb-3">
              <CalendarIcon className="w-5 h-5 text-cyan-300" />
            </div>
            <h3 className="font-extrabold text-sm text-white">Multi-Date Calendar</h3>
            <p className="text-xs text-blue-200 mt-1 font-medium leading-normal">
              Take attendance for any academic date with full history tracking.
            </p>
          </div>

          <div className="bg-[#0D2340]/80 p-5 rounded-2xl border border-blue-900/60 shadow-lg backdrop-blur-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-600/30 text-amber-300 flex items-center justify-center mb-3">
              <Users className="w-5 h-5 text-yellow-300" />
            </div>
            <h3 className="font-extrabold text-sm text-white">Software & Networking</h3>
            <p className="text-xs text-blue-200 mt-1 font-medium leading-normal">
              Tailored rosters for Software and Networking departments across ND & HND.
            </p>
          </div>

        </div>

      </main>

      {/* Footer with Samson Chibuikem Credit */}
      <footer className="w-full border-t border-blue-900/40 py-6 text-center text-xs text-blue-300/80 font-medium relative z-10 space-y-1">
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
