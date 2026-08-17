import React, { useState, useEffect } from 'react';
import { Download, PieChart, TrendingUp, BarChart2 } from 'lucide-react';
import { 
  PieChart as RePieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  ResponsiveContainer,
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  BarChart, 
  Bar 
} from 'recharts';
import axios from 'axios';

export default function ReportsPage() {
  const [data, setData] = useState({
    attendanceOverview: [
      { name: 'Present', value: 38, percentage: 72, color: '#10B981' },
      { name: 'Absent', value: 12, percentage: 28, color: '#EF4444' }
    ],
    attendanceTrend: [
      { date: '01 Feb', Present: 85, Absent: 15 },
      { date: '08 Feb', Present: 78, Absent: 22 },
      { date: '15 Feb', Present: 92, Absent: 8 },
      { date: '22 Feb', Present: 76, Absent: 24 },
      { date: '28 Feb', Present: 88, Absent: 12 }
    ],
    coursePerformance: [
      { course: 'SWD311', attendance: 76 },
      { course: 'CSC401', attendance: 68 },
      { course: 'NCC314', attendance: 79 },
      { course: 'MGT102', attendance: 75 }
    ]
  });

  useEffect(() => {
    axios.get('/api/reports')
      .then(res => {
        if (res.data) setData(res.data);
      })
      .catch(err => console.log(err));
  }, []);

  const handleDownloadReport = () => {
    alert("Generating official Federal Polytechnic Oko Attendance PDF Report...");
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">Attendance Reports & Analytics</h2>
          <p className="text-xs text-gray-500 font-medium">Real-time lecturer insights and attendance trends</p>
        </div>
        <button
          onClick={handleDownloadReport}
          className="px-4 py-2 bg-[#003399] hover:bg-[#002673] text-white font-bold rounded-lg text-xs flex items-center space-x-1.5 shadow transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Download Report</span>
        </button>
      </div>

      {/* Grid: Donut Chart + Line Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Donut Chart Card */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-3 mb-2">
            <PieChart className="w-5 h-5 text-blue-600" />
            <h3 className="text-sm font-bold text-gray-900">Attendance Overview</h3>
          </div>

          <div className="h-64 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={data.attendanceOverview}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.attendanceOverview.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val, name) => [`${val} Students`, name]} />
              </RePieChart>
            </ResponsiveContainer>
            
            {/* Donut Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-extrabold text-gray-900">76%</span>
              <span className="text-[10px] text-gray-500 font-bold uppercase">Rate</span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex justify-center space-x-6 pt-2 border-t border-gray-100 text-xs font-bold">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              <span className="text-gray-700">Present (72%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              <span className="text-gray-700">Absent (28%)</span>
            </div>
          </div>
        </div>

        {/* Line Chart Card */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-3 mb-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h3 className="text-sm font-bold text-gray-900">Attendance Trend (This Month)</h3>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.attendanceTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="Present" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="Absent" stroke="#EF4444" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex justify-center space-x-6 pt-2 border-t border-gray-100 text-xs font-bold">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              <span className="text-gray-700">Present %</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              <span className="text-gray-700">Absent %</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bar Chart: Course Performance */}
      <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-3">
        <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
          <BarChart2 className="w-5 h-5 text-indigo-600" />
          <h3 className="text-sm font-bold text-gray-900">Course Performance Comparison</h3>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.coursePerformance} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="course" tick={{ fontSize: 12, fontWeight: 700 }} />
              <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
              <Tooltip formatter={(val) => [`${val}% Attendance`, 'Rate']} />
              <Bar dataKey="attendance" fill="#003399" radius={[6, 6, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
