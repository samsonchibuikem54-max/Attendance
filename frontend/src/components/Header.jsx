import React, { useState, useRef, useEffect } from 'react';
import { Menu, Bell, User, Settings, LogOut, CheckCheck, Clock, Shield, ChevronDown } from 'lucide-react';

export default function Header({ 
  title = 'Dashboard', 
  lecturer = { name: 'MR IB', title: 'Lecturer', email: 'mrib@fedpolyoko.edu.ng' }, 
  onToggleMobileMenu,
  onNavigateTab,
  onLogout 
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Session Attendance Update', message: 'SWD311 attendance rate reached 76% for 17/08/2026.', time: '10 mins ago', read: false, type: 'attendance' },
    { id: 2, title: 'Upcoming Class Reminder', message: 'CSC401 Database Systems scheduled for Aug 19, 09:00 AM.', time: '1 hour ago', read: false, type: 'calendar' },
    { id: 3, title: 'New Student Roster Addition', message: 'Student OKAFOR CHINEDU added to SWD311 roster.', time: '3 hours ago', read: false, type: 'student' }
  ]);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  return (
    <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3.5 flex items-center justify-between shadow-sm sticky top-0 z-30">
      {/* Left side: Hamburger + Page Title */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        <button 
          onClick={onToggleMobileMenu}
          className="text-gray-600 hover:text-gray-900 focus:outline-none p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          title="Toggle Navigation Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h2 className="text-lg sm:text-xl font-extrabold text-gray-800 tracking-tight">
          {title}
        </h2>
      </div>

      {/* Right side: Notifications + User Profile Menu */}
      <div className="flex items-center space-x-3 sm:space-x-5">
        
        {/* 1. Notifications Dropdown Container */}
        <div className="relative" ref={notifRef}>
          <button 
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="relative text-gray-500 hover:text-gray-800 p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none"
            title="Notifications"
          >
            <Bell className="w-5 h-5 text-gray-700" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Modal Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden text-xs">
              <div className="p-3.5 bg-[#071933] text-white flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bell className="w-4 h-4 text-blue-300" />
                  <span className="font-extrabold text-sm">Lecturer Notifications</span>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 bg-red-500 text-white rounded-full text-[10px] font-bold">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button 
                    onClick={handleMarkAllRead} 
                    className="text-[11px] text-blue-200 hover:text-white font-semibold flex items-center space-x-1"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    <span>Mark all read</span>
                  </button>
                )}
              </div>

              {/* Notification List */}
              <div className="max-h-80 overflow-y-auto divide-y divide-gray-100">
                {notifications.map((n) => (
                  <div 
                    key={n.id} 
                    className={`p-3.5 hover:bg-gray-50 transition-colors flex items-start space-x-3 ${
                      !n.read ? 'bg-blue-50/50' : ''
                    }`}
                  >
                    <div className={`p-2 rounded-xl flex-shrink-0 ${
                      n.type === 'attendance' ? 'bg-emerald-100 text-emerald-700' :
                      n.type === 'calendar' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                    }`}>
                      <Bell className="w-4 h-4" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-gray-900 text-xs">{n.title}</h4>
                        <span className="text-[10px] text-gray-400 font-medium">{n.time}</span>
                      </div>
                      <p className="text-gray-600 text-[11px] leading-relaxed">{n.message}</p>
                    </div>
                  </div>
                ))}

                {notifications.length === 0 && (
                  <div className="p-8 text-center text-gray-400 font-medium">
                    No new notifications
                  </div>
                )}
              </div>

              {/* Footer */}
              {notifications.length > 0 && (
                <div className="p-2 bg-gray-50 border-t border-gray-100 text-center">
                  <button 
                    onClick={handleClearNotifications}
                    className="text-[11px] font-bold text-red-600 hover:underline"
                  >
                    Clear All Notifications
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 2. User Profile Dropdown Container */}
        <div className="relative" ref={profileRef}>
          <button 
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center space-x-2 pl-3 border-l border-gray-200 hover:opacity-90 focus:outline-none"
          >
            <div className="w-9 h-9 rounded-full bg-[#003399] text-white flex items-center justify-center font-bold text-sm shadow flex-shrink-0 border-2 border-blue-200">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-extrabold text-gray-900 leading-tight">
                {lecturer.name}
              </span>
              <span className="text-[11px] font-medium text-gray-500">
                {lecturer.title}
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400 hidden sm:inline" />
          </button>

          {/* Lecturer Profile Dropdown Menu */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden text-xs">
              {/* Card Header */}
              <div className="p-4 bg-[#071933] text-white space-y-1">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-white text-[#003399] flex items-center justify-center font-black text-lg shadow">
                    {lecturer.name ? lecturer.name.charAt(0) : 'M'}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-white">{lecturer.name}</h3>
                    <p className="text-[11px] text-blue-200 font-medium">{lecturer.title}</p>
                  </div>
                </div>
                <div className="pt-2 text-[10px] text-gray-300 font-medium border-t border-blue-900/60 truncate">
                  {lecturer.email}
                </div>
              </div>

              {/* Menu Links */}
              <div className="p-2 space-y-1">
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    if (onNavigateTab) onNavigateTab('settings');
                  }}
                  className="w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-blue-50 hover:text-blue-900 font-bold transition-colors"
                >
                  <User className="w-4 h-4 text-blue-600" />
                  <span>My Lecturer Profile</span>
                </button>

                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    if (onNavigateTab) onNavigateTab('settings');
                  }}
                  className="w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-blue-50 hover:text-blue-900 font-bold transition-colors"
                >
                  <Settings className="w-4 h-4 text-gray-500" />
                  <span>Account & Portal Settings</span>
                </button>
              </div>

              {/* Logout Button */}
              <div className="p-2 border-t border-gray-100 bg-gray-50">
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    if (onLogout) onLogout();
                  }}
                  className="w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-red-600 hover:bg-red-50 font-bold transition-colors"
                >
                  <LogOut className="w-4 h-4 text-red-500" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
