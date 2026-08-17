import React, { useState, useEffect } from 'react';
import { Search, UserPlus, Trash2, Mail, Shield, CheckCircle } from 'lucide-react';
import axios from 'axios';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    axios.get(`/api/students?search=${encodeURIComponent(search)}&limit=20`)
      .then(res => setStudents(res.data.students))
      .catch(err => console.log(err));
  }, [search]);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">Student Directory</h2>
          <p className="text-xs text-gray-500 font-medium">All students registered in MR IB's courses</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden p-5 space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student name or matric number..."
            className="w-full pl-9 pr-4 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#071933] text-white text-xs font-bold uppercase tracking-wider">
              <th className="py-3 px-4">Matric</th>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Overall Attendance %</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-xs font-semibold text-gray-800">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-3.5 px-4 font-mono text-gray-600">{student.matric}</td>
                <td className="py-3.5 px-4 font-bold text-gray-900">{student.name}</td>
                <td className="py-3.5 px-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold ${
                    student.status === 'Present'
                      ? 'bg-[#E6F4EA] text-[#137333]'
                      : 'bg-[#FCE8E6] text-[#C5221F]'
                  }`}>
                    {student.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 font-bold text-blue-700">{student.attendanceRate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
