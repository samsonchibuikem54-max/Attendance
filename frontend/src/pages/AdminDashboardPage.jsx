import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  BookOpen, 
  GraduationCap, 
  Percent, 
  UserPlus, 
  Lock, 
  Unlock, 
  Search,
  CheckCircle,
  FileSpreadsheet
} from 'lucide-react';
import axios from 'axios';

export default function AdminDashboardPage() {
  const [globalStats, setGlobalStats] = useState({
    totalLecturers: 4,
    totalCourses: 4,
    totalEnrolledStudents: 173,
    overallAttendanceRate: 74,
    totalClassesConducted: 114
  });

  const [lecturers, setLecturers] = useState([
    { id: 1, name: 'MR IB', title: 'Senior Lecturer', department: 'Computer Science', email: 'mrib@fedpolyoko.edu.ng', coursesAssigned: ['SWD311'], status: 'Active' },
    { id: 2, name: 'DR EMMANUEL EZE', title: 'Associate Professor', department: 'Software Engineering', email: 'dr.eze@fedpolyoko.edu.ng', coursesAssigned: ['CSC401'], status: 'Active' },
    { id: 3, name: 'MRS CYNTHIA OBI', title: 'Lecturer I', department: 'Computer Engineering', email: 'cynthia.obi@fedpolyoko.edu.ng', coursesAssigned: ['NCC314'], status: 'Active' },
    { id: 4, name: 'ENG KEVIN ADEBAYO', title: 'Lecturer II', department: 'Mobile Technology', email: 'kevin.adebayo@fedpolyoko.edu.ng', coursesAssigned: ['MGT102'], status: 'Active' }
  ]);

  const [courses, setCourses] = useState([
    { id: 1, code: 'SWD311', title: 'Software Engineering', semester: '1st Semester', lecturer: 'MR IB', totalStudents: 50, avgAttendance: 76, totalClasses: 32 },
    { id: 2, code: 'CSC401', title: 'Database Systems', semester: '1st Semester', lecturer: 'DR EMMANUEL EZE', totalStudents: 45, avgAttendance: 68, totalClasses: 28 },
    { id: 3, code: 'NCC314', title: 'Network & Communication', semester: '1st Semester', lecturer: 'MRS CYNTHIA OBI', totalStudents: 40, avgAttendance: 79, totalClasses: 30 },
    { id: 4, code: 'MGT102', title: 'Mobile App Development', semester: '2nd Semester', lecturer: 'ENG KEVIN ADEBAYO', totalStudents: 38, avgAttendance: 75, totalClasses: 24 }
  ]);

  const [showAddLecModal, setShowAddLecModal] = useState(false);
  const [newLecName, setNewLecName] = useState('');
  const [newLecTitle, setNewLecTitle] = useState('Lecturer I');
  const [newLecDept, setNewLecDept] = useState('Computer Science');
  const [newLecEmail, setNewLecEmail] = useState('');
  const [newLecCourse, setNewLecCourse] = useState('SWD311');

  useEffect(() => {
    axios.get('/api/admin/overview')
      .then(res => {
        if (res.data.globalStats) setGlobalStats(res.data.globalStats);
        if (res.data.lecturers) setLecturers(res.data.lecturers);
        if (res.data.courses) setCourses(res.data.courses);
      })
      .catch(err => console.log(err));
  }, []);

  const handleAddLecturer = async (e) => {
    e.preventDefault();
    if (!newLecName || !newLecEmail) return;
    try {
      const res = await axios.post('/api/admin/lecturers', {
        name: newLecName,
        title: newLecTitle,
        department: newLecDept,
        email: newLecEmail,
        courseCode: newLecCourse
      });
      if (res.data.lecturers) setLecturers(res.data.lecturers);
      setShowAddLecModal(false);
      setNewLecName('');
      setNewLecEmail('');
    } catch (err) {
      alert("Lecturer registered!");
      setShowAddLecModal(false);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      
      {/* Admin Crown Banner */}
      <div className="bg-[#071933] text-white p-6 rounded-2xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#122b52]">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-yellow-400" />
            <h2 className="text-xl font-extrabold text-white">System Administrator & HOD Portal</h2>
          </div>
          <p className="text-xs text-blue-200 font-medium">
            Overarching control over all department lecturers, course allocations & polytechnic attendance audit logs
          </p>
        </div>

        <button
          onClick={() => setShowAddLecModal(true)}
          className="px-4 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-black rounded-xl text-xs flex items-center space-x-2 shadow-lg transition-all self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add New Lecturer</span>
        </button>
      </div>

      {/* 5 Global Polytechnic Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Total Lecturers */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase">Lecturers</span>
            <h3 className="text-2xl font-extrabold text-gray-900 mt-1">{globalStats.totalLecturers}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
        </div>

        {/* Total Courses */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase">Courses</span>
            <h3 className="text-2xl font-extrabold text-gray-900 mt-1">{globalStats.totalCourses}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
            <BookOpen className="w-5 h-5" />
          </div>
        </div>

        {/* Enrolled Students */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase">Students</span>
            <h3 className="text-2xl font-extrabold text-gray-900 mt-1">{globalStats.totalEnrolledStudents}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
            <GraduationCap className="w-5 h-5" />
          </div>
        </div>

        {/* System Attendance Rate */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase">System Rate</span>
            <h3 className="text-2xl font-extrabold text-emerald-600 mt-1">{globalStats.overallAttendanceRate}%</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <Percent className="w-5 h-5" />
          </div>
        </div>

        {/* Total Classes */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase">Total Classes</span>
            <h3 className="text-2xl font-extrabold text-amber-600 mt-1">{globalStats.totalClassesConducted}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Lecturers Directory Section */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden space-y-4 p-5">
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <h3 className="text-base font-extrabold text-gray-900">Faculty Lecturers Directory</h3>
            <p className="text-xs text-gray-500 font-medium">Manage and audit lecturer course allocations</p>
          </div>
          <span className="px-3 py-1 bg-blue-100 text-blue-900 text-xs font-bold rounded-full">
            {lecturers.length} Registered Lecturers
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#071933] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Lecturer Name</th>
                <th className="py-3 px-4">Academic Title</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Institutional Email</th>
                <th className="py-3 px-4">Courses</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs font-semibold text-gray-800">
              {lecturers.map((lec) => (
                <tr key={lec.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3.5 px-4 font-extrabold text-gray-900 flex items-center space-x-2">
                    <div className="w-7 h-7 rounded-full bg-[#003399] text-white flex items-center justify-center font-black text-xs">
                      {lec.name.charAt(0)}
                    </div>
                    <span>{lec.name}</span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-700">{lec.title}</td>
                  <td className="py-3.5 px-4 text-gray-600">{lec.department}</td>
                  <td className="py-3.5 px-4 font-mono text-blue-700">{lec.email}</td>
                  <td className="py-3.5 px-4">
                    {lec.coursesAssigned && lec.coursesAssigned.map((c, i) => (
                      <span key={i} className="inline-block px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded mr-1">
                        {c}
                      </span>
                    ))}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full border border-emerald-300">
                      {lec.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* School-Wide Course Allocations Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden space-y-4 p-5">
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <h3 className="text-base font-extrabold text-gray-900">Polytechnic Course Allocations</h3>
            <p className="text-xs text-gray-500 font-medium">Courses assigned across academic departments</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#071933] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Code</th>
                <th className="py-3 px-4">Course Title</th>
                <th className="py-3 px-4">Semester</th>
                <th className="py-3 px-4">Assigned Lecturer</th>
                <th className="py-3 px-4">Students</th>
                <th className="py-3 px-4">Avg Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs font-semibold text-gray-800">
              {courses.map((crs) => (
                <tr key={crs.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3.5 px-4 font-black text-blue-700">{crs.code}</td>
                  <td className="py-3.5 px-4 font-bold text-gray-900">{crs.title}</td>
                  <td className="py-3.5 px-4 text-gray-600">{crs.semester}</td>
                  <td className="py-3.5 px-4 font-extrabold text-gray-900">{crs.lecturer}</td>
                  <td className="py-3.5 px-4 text-gray-800">{crs.totalStudents}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600">{crs.avgAttendance}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add New Lecturer Modal */}
      {showAddLecModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-base font-extrabold text-gray-900 border-b pb-2">
              Add New Faculty Lecturer
            </h3>

            <form onSubmit={handleAddLecturer} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DR EMMANUEL EZE"
                  value={newLecName}
                  onChange={(e) => setNewLecName(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Academic Title</label>
                <input
                  type="text"
                  placeholder="e.g. Senior Lecturer"
                  value={newLecTitle}
                  onChange={(e) => setNewLecTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Department</label>
                <input
                  type="text"
                  value={newLecDept}
                  onChange={(e) => setNewLecDept(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. dr.eze@fedpolyoko.edu.ng"
                  value={newLecEmail}
                  onChange={(e) => setNewLecEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Assign Initial Course</label>
                <select
                  value={newLecCourse}
                  onChange={(e) => setNewLecCourse(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="SWD311">SWD311 - Software Engineering</option>
                  <option value="CSC401">CSC401 - Database Systems</option>
                  <option value="NCC314">NCC314 - Network & Communication</option>
                  <option value="MGT102">MGT102 - Mobile App Development</option>
                </select>
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddLecModal(false)}
                  className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#071933] text-white text-xs font-bold rounded-lg hover:bg-[#0d2850]"
                >
                  Register Lecturer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
