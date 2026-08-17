import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ClockHeaderBar from './components/ClockHeaderBar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminLoginPage from './pages/AdminLoginPage';
import DashboardPage from './pages/DashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import GradebookPage from './pages/GradebookPage';
import CoursesPage from './pages/CoursesPage';
import StudentsPage from './pages/StudentsPage';
import AttendancePage from './pages/AttendancePage';
import ReportsPage from './pages/ReportsPage';
import CalendarPage from './pages/CalendarPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const isAdminPortal = pathname === '/admin' || pathname.startsWith('/admin');

  // Lecturer Auth State (Default to 'home' for welcome landing page)
  const [lecturerAuthState, setLecturerAuthState] = useState('home'); // 'home' | 'login' | 'register' | 'app'
  const [lecturerActiveTab, setLecturerActiveTab] = useState('dashboard');
  const [lecturer, setLecturer] = useState({
    name: 'MR IB',
    title: 'Lecturer',
    email: 'mrib@fedpolyoko.edu.ng'
  });

  // Admin Auth State
  const [adminAuthState, setAdminAuthState] = useState('login'); // 'login' | 'app'
  const [adminActiveTab, setAdminActiveTab] = useState('admin-dashboard');
  const [adminUser, setAdminUser] = useState({
    name: 'DR A. C. OKONKWO',
    title: 'HOD / System Administrator',
    role: 'ADMIN',
    email: 'admin@fedpolyoko.edu.ng'
  });

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handlers for Lecturer Login & Register
  const handleLecturerLogin = (user) => {
    if (user && user.name) {
      setLecturer(prev => ({
        ...prev,
        name: user.name,
        email: user.email || prev.email,
        title: user.title || 'Lecturer'
      }));
    }
    setLecturerAuthState('app');
  };

  const handleLecturerRegister = (user) => {
    if (user && user.name) {
      setLecturer(prev => ({
        ...prev,
        name: user.name,
        email: user.email || prev.email,
        title: user.title || 'Lecturer'
      }));
    }
    setLecturerAuthState('app');
  };

  // Handlers for Admin Login
  const handleAdminLogin = (user) => {
    if (user && user.name) {
      setAdminUser({
        name: user.name,
        title: user.title || 'HOD / System Administrator',
        role: 'ADMIN',
        email: user.email || 'admin@fedpolyoko.edu.ng'
      });
    }
    setAdminAuthState('app');
  };

  // ==========================================
  // RENDER DEDICATED ADMIN PORTAL (/admin)
  // ==========================================
  if (isAdminPortal) {
    if (adminAuthState === 'login') {
      return <AdminLoginPage onAdminLogin={handleAdminLogin} />;
    }

    let adminContent = <AdminDashboardPage />;
    let adminPageTitle = 'Admin & HOD Control Portal';

    switch (adminActiveTab) {
      case 'admin-dashboard':
        adminContent = <AdminDashboardPage />;
        adminPageTitle = 'Admin & HOD Overview';
        break;
      case 'courses':
        adminContent = <CoursesPage />;
        adminPageTitle = 'Course Allocations';
        break;
      case 'students':
        adminContent = <StudentsPage />;
        adminPageTitle = 'Students Directory';
        break;
      case 'reports':
        adminContent = <ReportsPage />;
        adminPageTitle = 'Polytechnic Reports & Analytics';
        break;
      case 'calendar':
        adminContent = <CalendarPage />;
        adminPageTitle = 'Academic Timetable Calendar';
        break;
      case 'settings':
        adminContent = <SettingsPage lecturer={adminUser} />;
        adminPageTitle = 'System Admin Settings';
        break;
      default:
        adminContent = <AdminDashboardPage />;
        adminPageTitle = 'Admin Overview';
    }

    return (
      <div className="flex h-screen w-screen overflow-hidden bg-[#EEF2F6]">
      <Sidebar
        activeTab={adminActiveTab}
        setActiveTab={setAdminActiveTab}
        onLogout={() => setAdminAuthState('login')}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isAdminPortal={true}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden w-full">
        <Header 
          title={adminPageTitle} 
          lecturer={adminUser}
          onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          onNavigateTab={(tab) => setAdminActiveTab(tab)}
          onLogout={() => setAdminAuthState('login')}
        />

        <ClockHeaderBar />

        <main className="flex-1 overflow-y-auto bg-[#EEF2F6] pb-10 p-3 sm:p-6 flex flex-col justify-between">
          <div className="flex-1">
            {adminContent}
          </div>

          <footer className="mt-10 pt-4 border-t border-slate-300/80 text-center text-xs text-slate-500 font-medium space-y-1">
            <p className="font-bold text-slate-700">
              Developed & Designed by samzzy.dev © 2026 Federal Polytechnic Oko. All Rights Reserved.
            </p>
            <p className="text-[11px] text-slate-400">
              HOD & System Administrator Control Portal
            </p>
          </footer>
        </main>
        </div>
      </div>
    );
  }

  // ==========================================
  // RENDER LECTURER PORTAL (/)
  // ==========================================
  if (lecturerAuthState === 'home') {
    return (
      <HomePage
        goToLogin={() => setLecturerAuthState('login')}
        goToRegister={() => setLecturerAuthState('register')}
        goToApp={() => setLecturerAuthState('login')}
      />
    );
  }

  if (lecturerAuthState === 'login') {
    return (
      <LoginPage
        onLogin={handleLecturerLogin}
        goToRegister={() => setLecturerAuthState('register')}
        goToHome={() => setLecturerAuthState('home')}
      />
    );
  }

  if (lecturerAuthState === 'register') {
    return (
      <RegisterPage
        onRegister={handleLecturerRegister}
        goToLogin={() => setLecturerAuthState('login')}
        goToHome={() => setLecturerAuthState('home')}
      />
    );
  }

  let lecturerContent = <DashboardPage />;
  let lecturerPageTitle = 'Dashboard';

  switch (lecturerActiveTab) {
    case 'dashboard':
      lecturerContent = <DashboardPage />;
      lecturerPageTitle = 'Lecturer Dashboard';
      break;
    case 'gradebook':
      lecturerContent = <GradebookPage />;
      lecturerPageTitle = 'Gradebook & Marks Recording';
      break;
    case 'courses':
      lecturerContent = <CoursesPage />;
      lecturerPageTitle = 'My Teaching Courses';
      break;
    case 'students':
      lecturerContent = <StudentsPage />;
      lecturerPageTitle = 'Students Directory';
      break;
    case 'attendance':
      lecturerContent = <AttendancePage />;
      lecturerPageTitle = 'Active Attendance Session';
      break;
    case 'reports':
      lecturerContent = <ReportsPage />;
      lecturerPageTitle = 'Reports & Analytics';
      break;
    case 'calendar':
      lecturerContent = <CalendarPage />;
      lecturerPageTitle = 'Timetable Calendar';
      break;
    case 'settings':
      lecturerContent = <SettingsPage lecturer={lecturer} />;
      lecturerPageTitle = 'Lecturer Settings';
      break;
    default:
      lecturerContent = <DashboardPage />;
      lecturerPageTitle = 'Lecturer Dashboard';
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F3F6FA]">
      <Sidebar
        activeTab={lecturerActiveTab}
        setActiveTab={setLecturerActiveTab}
        onLogout={() => setLecturerAuthState('home')}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isAdminPortal={false}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden w-full">
        <Header 
          title={lecturerPageTitle} 
          lecturer={lecturer}
          onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          onNavigateTab={(tab) => setLecturerActiveTab(tab)}
          onLogout={() => setLecturerAuthState('home')}
        />

        <ClockHeaderBar />

        <main className="flex-1 overflow-y-auto bg-[#F3F6FA] pb-10 p-3 sm:p-6 flex flex-col justify-between">
          <div className="flex-1">
            {lecturerContent}
          </div>

          <footer className="mt-10 pt-4 border-t border-slate-300/80 text-center text-xs text-slate-500 font-medium flex flex-col items-center space-y-2">
            <img src="/logo.png" alt="Federal Poly Oko Emblem" className="w-8 h-8 object-contain drop-shadow-sm" />
            <div>
              <p className="font-bold text-slate-700">
                Developed & Designed by samzzy.dev © 2026 Federal Polytechnic Oko. All Rights Reserved.
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Fed Poly Oko Portal For Online Class Attendance Checking & Lecturer Management System
              </p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
