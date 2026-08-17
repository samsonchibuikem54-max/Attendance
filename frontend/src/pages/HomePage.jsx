import React from 'react';
import Logo from '../components/Logo';

export default function HomePage({ goToLogin, goToRegister, goToApp }) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#051329] via-[#071933] to-[#0D284D] text-white flex flex-col justify-between relative overflow-hidden font-sans py-8 px-6">
      
      {/* Dynamic Gold & Royal Navy Background Swirls */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/3 w-[30rem] h-[30rem] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Centered Logo & School Name Header (Clean Logo Alone Without Box or Border) */}
      <header className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center relative z-10 space-y-3">
        <Logo size="lg" />
        <div>
          <h1 className="font-black text-xl sm:text-3xl tracking-wide text-white leading-snug drop-shadow-md">
            FEDERAL POLYTECHNIC OKO
          </h1>
          <p className="text-xs sm:text-sm font-extrabold text-yellow-400 tracking-widest uppercase mt-1 drop-shadow-xs">
            ATTENDANCE & ACADEMIC MANAGEMENT SYSTEM
          </p>
        </div>
      </header>

      {/* Main Hero Welcome Section */}
      <main className="w-full max-w-4xl mx-auto text-center relative z-10 flex-1 flex flex-col justify-center items-center py-10">
        
        {/* Main Heading with Golden Yellow Text Highlights */}
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight max-w-3xl drop-shadow-md">
          Streamlined Class Attendance &{' '}
          <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Marks Management
          </span>
        </h2>

        <p className="mt-5 text-sm sm:text-base text-blue-100 max-w-2xl font-semibold leading-relaxed drop-shadow-xs">
          Designed for Lecturers to take live class attendance, manage student rosters across ND1, ND2, HND1 & HND2, and record Continuous Assessment grades.
        </p>

        {/* Action Buttons (Gold & Deep Blue Mixture) */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
          
          {/* Royal Blue Button */}
          <button
            onClick={goToApp || goToLogin}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-black rounded-2xl text-sm shadow-xl border border-blue-400/30 transition-all transform hover:scale-[1.02]"
          >
            Lecturer Sign In
          </button>

          {/* Golden Yellow Button */}
          <button
            onClick={goToRegister}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 hover:from-yellow-500 hover:to-amber-600 text-blue-950 font-black rounded-2xl text-sm shadow-xl border border-yellow-300 transition-all transform hover:scale-[1.02]"
          >
            Register Account
          </button>

        </div>

        {/* Feature Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full text-left">
          
          <div className="bg-[#091D3B]/90 p-5 rounded-2xl border border-yellow-400/20 shadow-xl backdrop-blur-xs transform hover:-translate-y-1 transition-transform">
            <h3 className="font-black text-sm text-yellow-300">Live Attendance Sheet</h3>
            <p className="text-xs text-blue-100 mt-2 font-medium leading-relaxed">
              Mark student presence with single-click toggle controls during lectures.
            </p>
          </div>

          <div className="bg-[#091D3B]/90 p-5 rounded-2xl border border-yellow-400/20 shadow-xl backdrop-blur-xs transform hover:-translate-y-1 transition-transform">
            <h3 className="font-black text-sm text-yellow-300">Gradebook & Scores</h3>
            <p className="text-xs text-blue-100 mt-2 font-medium leading-relaxed">
              Record CA tests, attendance scores, and final exam marks with auto grading.
            </p>
          </div>

          <div className="bg-[#091D3B]/90 p-5 rounded-2xl border border-yellow-400/20 shadow-xl backdrop-blur-xs transform hover:-translate-y-1 transition-transform">
            <h3 className="font-black text-sm text-yellow-300">Multi-Date Calendar</h3>
            <p className="text-xs text-blue-100 mt-2 font-medium leading-relaxed">
              Take attendance for any academic date with full history tracking.
            </p>
          </div>

          <div className="bg-[#091D3B]/90 p-5 rounded-2xl border border-yellow-400/20 shadow-xl backdrop-blur-xs transform hover:-translate-y-1 transition-transform">
            <h3 className="font-black text-sm text-yellow-300">Software & Networking</h3>
            <p className="text-xs text-blue-100 mt-2 font-medium leading-relaxed">
              Tailored rosters for Software and Networking departments across ND & HND.
            </p>
          </div>

        </div>

      </main>

      {/* Footer with Crest Logo & samzzy.dev Credit */}
      <footer className="w-full border-t border-yellow-400/30 pt-5 text-center text-xs text-blue-200 font-medium relative z-10 flex flex-col items-center space-y-2">
        <img src="/logo.png" alt="Federal Poly Oko Emblem" className="w-10 h-10 object-contain drop-shadow-md" />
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
