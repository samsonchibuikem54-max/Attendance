import React from 'react';
import DashboardPage from './DashboardPage';

export default function AttendancePage() {
  return (
    <div>
      <div className="bg-[#071933] text-white p-4 px-8 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Active Attendance Session</h2>
          <p className="text-xs text-blue-200">Lecturer portal - Live attendance taking & management</p>
        </div>
      </div>
      <DashboardPage />
    </div>
  );
}
