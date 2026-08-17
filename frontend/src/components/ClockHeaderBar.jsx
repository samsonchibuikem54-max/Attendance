import React, { useState, useEffect } from 'react';
import { Clock, Calendar, ShieldCheck } from 'lucide-react';

export default function ClockHeaderBar() {
  const [time, setTime] = useState(new Date(2026, 7, 17, 12, 1, 5));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => new Date(prev.getTime() + 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const dayName = days[time.getDay()];
  const monthName = months[time.getMonth()];
  const dateNum = time.getDate();
  const year = time.getFullYear();

  // Format 12-hour clock time with AM/PM
  let hours = time.getHours();
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const seconds = String(time.getSeconds()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 becomes 12
  const formattedHours = String(hours).padStart(2, '0');

  return (
    <div className="bg-[#071933] text-white px-4 sm:px-6 py-2.5 flex flex-col sm:flex-row items-center justify-between text-xs font-semibold border-b border-[#0e2854] shadow-inner gap-2">
      {/* Left: Day & Full Date */}
      <div className="flex items-center space-x-2 text-blue-200">
        <Calendar className="w-4 h-4 text-blue-400 flex-shrink-0" />
        <span>
          <strong className="text-white font-extrabold">{dayName}</strong>, {dateNum} {monthName} {year}
        </span>
        <span className="hidden md:inline px-2 py-0.5 bg-blue-900/60 text-blue-300 rounded text-[10px] font-bold border border-blue-700/50">
          Academic Week 4 • 1st Semester
        </span>
      </div>

      {/* Right: Live Digital Ticking Clock */}
      <div className="flex items-center space-x-2 bg-[#0d274e] px-3 py-1 rounded-lg border border-blue-800/60 shadow-sm">
        <Clock className="w-4 h-4 text-emerald-400 animate-pulse" />
        <span className="font-mono text-sm font-black text-white tracking-widest">
          {formattedHours}:{minutes}:{seconds} <span className="text-emerald-400 text-xs font-bold">{ampm}</span>
        </span>
        <span className="text-[10px] text-gray-400 border-l border-blue-800 pl-2 hidden lg:inline">
          WAT (UTC+1)
        </span>
      </div>
    </div>
  );
}
