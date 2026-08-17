import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  CheckSquare, 
  BarChart3, 
  Calendar as CalendarIcon, 
  Settings, 
  LogOut,
  X,
  ShieldCheck,
  GraduationCap,
  Award
} from 'lucide-react';
import Logo from './Logo';

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  onLogout, 
  isMobileMenuOpen, 
  setIsMobileMenuOpen,
  isAdminPortal
}) {
  const lecturerNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'gradebook', label: 'Gradebook & Marks', icon: Award },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'attendance', label: 'Attendance', icon: CheckSquare },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const adminNavItems = [
    { id: 'admin-dashboard', label: 'Admin Overview', icon: ShieldCheck },
    { id: 'courses', label: 'Course Allocations', icon: BookOpen },
    { id: 'students', label: 'Students Directory', icon: GraduationCap },
    { id: 'reports', label: 'Polytechnic Reports', icon: BarChart3 },
    { id: 'calendar', label: 'Academic Calendar', icon: CalendarIcon },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  const navItems = isAdminPortal ? adminNavItems : lecturerNavItems;

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)} 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-xs transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed md:static top-0 left-0 bottom-0 z-50
        w-64 bg-[#071933] text-white flex flex-col justify-between flex-shrink-0 h-full shadow-2xl border-r border-[#0e274a]
        transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        
        {/* Brand Header */}
        <div>
          <div className="p-5 border-b border-[#122b52] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Logo size="md" />
              <div>
                <h1 className="font-extrabold text-sm tracking-wide text-white leading-snug">
                  FEDERAL POLYTECHNIC OKO
                </h1>
                <p className="text-[9px] font-bold text-blue-300 tracking-wider uppercase mt-0.5">
                  {isAdminPortal ? 'ADMINISTRATOR PORTAL' : 'ATTENDANCE & MARKS'}
                </p>
              </div>
            </div>

            {/* Mobile Close Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="md:hidden text-gray-400 hover:text-white p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mt-6 px-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-180px)]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#1657D9] text-white shadow-lg shadow-blue-900/40 translate-x-1'
                      : 'text-gray-300 hover:bg-[#0e2852] hover:text-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-blue-300'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Logout Footer */}
        <div className="p-4 border-t border-[#122b52] mb-2 space-y-2">
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onLogout();
            }}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold text-gray-300 hover:bg-red-900/30 hover:text-red-300 transition-colors"
          >
            <LogOut className="w-5 h-5 text-red-400" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
