import React from 'react';
import Logo from '../components/Logo';

export default function HomePage({ goToLogin, goToRegister, goToApp }) {
  return (
    <div className="min-h-screen w-full bg-[#071933] text-white flex flex-col justify-between relative overflow-hidden font-sans py-8 px-6">
      
      {/* Centered Logo & School Name Header */}
      <header className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center relative z-10 space-y-3">
        <Logo size="lg" />
        <div>
          <h1 className="font-black text-xl sm:text-2xl tracking-wide text-white leading-snug">
            FEDERAL POLYTECHNIC OKO
          </h1>
          <p className="text-xs font-bold text-yellow-400 tracking-wider uppercase mt-1">
            ATTENDANCE & ACADEMIC MANAGEMENT SYSTEM
          </p>
        </div>
      </header>

      {/* Main Hero Welcome Section */}
      <main className="w-full max-w-4xl mx-auto text-center relative z-10 flex-1 flex flex-col justify-center items-center py-10">
        
        {/* Main Heading */}
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight max-w-3xl">
          Streamlined Class Attendance & Marks Management System
        </h2>

        <p className="mt-5 text-sm sm:text-base text-blue-200/90 max-w-2xl font-medium leading-relaxed">
          Designed for Lecturers to take live class attendance, manage student rosters across ND1, ND2, HND1 & HND2, and record Continuous Assessment grades.
        </p>

        {/* Action Buttons (Navigates directly to the Site Proper / Dashboard / Sign In) */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
          <button
            onClick={goToApp || goToLogin}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#1657D9] hover:bg-blue-600 text-white font-black rounded-2xl text-sm shadow-xl transition-all"
          >
            Lecturer Sign In
          </button>

          <button
            onClick={goToRegister}
            className="w-full sm:w-auto px-8 py-3.5 bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-black rounded-2xl text-sm shadow-xl transition-all"
          >
            Register Account
          </button>
        </div>

        {/* Clean Feature Cards (Without icons) */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full text-left">
          
          <div className="bg-[#0D2340] p-5 rounded-2xl border border-blue-900/60 shadow-lg">
            <h3 className="font-extrabold text-sm text-white">Live Attendance Sheet</h3>
            <p className="text-xs text-blue-200 mt-2 font-medium leading-relaxed">
              Mark student presence with single-click toggle controls during lectures.
            </p>
          </div>

          <div className="bg-[#0D2340] p-5 rounded-2xl border border-blue-900/60 shadow-lg">
            <h3 className="font-extrabold text-sm text-white">Gradebook & Scores</h3>
            <p className="text-xs text-blue-200 mt-2 font-medium leading-relaxed">
              Record CA tests, attendance scores, and final exam marks with auto grading.
            </p>
          </div>

          <div className="bg-[#0D2340] p-5 rounded-2xl border border-blue-900/60 shadow-lg">
            <h3 className="font-extrabold text-sm text-white">Multi-Date Calendar</h3>
            <p className="text-xs text-blue-200 mt-2 font-medium leading-relaxed">
              Take attendance for any academic date with full history tracking.
            </p>
          </div>

          <div className="bg-[#0D2340] p-5 rounded-2xl border border-blue-900/60 shadow-lg">
            <h3 className="font-extrabold text-sm text-white">Software & Networking</h3>
            <p className="text-xs text-blue-200 mt-2 font-medium leading-relaxed">
              Tailored rosters for Software and Networking departments across ND & HND.
            </p>
          </div>

        </div>

      </main>

      {/* Footer with Samson Chibuikem Credit */}
      <footer className="w-full border-t border-blue-900/40 pt-5 text-center text-xs text-blue-300 font-medium relative z-10 space-y-1">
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
