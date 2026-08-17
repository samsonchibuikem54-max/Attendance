import React, { useState, useEffect } from 'react';
import { Plus, BookOpen, Users, Percent, CheckCircle } from 'lucide-react';
import axios from 'axios';

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [summary, setSummary] = useState({
    totalCourses: 0,
    totalStudents: 0,
    avgAttendance: '0%',
    totalClasses: 0
  });

  const [showModal, setShowModal] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newLevel, setNewLevel] = useState('ND1');
  const [newSemester, setNewSemester] = useState('1st Semester');

  const fetchCoursesData = async () => {
    try {
      const res = await axios.get('/api/courses');
      if (res.data.courses) {
        setCourses(res.data.courses);
        // Calculate live summary
        const totalCrs = res.data.courses.length;
        const totalStuds = res.data.courses.reduce((acc, c) => acc + (c.totalStudents || 0), 0);
        const totalClassesCount = res.data.courses.reduce((acc, c) => acc + (c.totalClasses || 0), 0);
        const avgAtt = totalCrs > 0 
          ? Math.round(res.data.courses.reduce((acc, c) => acc + (c.avgAttendance || 0), 0) / totalCrs) + '%' 
          : '0%';

        setSummary({
          totalCourses: totalCrs,
          totalStudents: totalStuds,
          avgAttendance: avgAtt,
          totalClasses: totalClassesCount
        });
      }
    } catch (err) {
      console.warn("Using local courses state", err);
    }
  };

  useEffect(() => {
    fetchCoursesData();
  }, []);

  const handleAddCourse = async (e) => {
    e.preventDefault();
    if (!newCode || !newTitle) return;

    try {
      const res = await axios.post('/api/courses', {
        code: newCode,
        title: newTitle,
        level: newLevel,
        semester: newSemester
      });

      if (res.data.courses) {
        setCourses(res.data.courses);
      } else {
        const newCourseObj = {
          id: Date.now(),
          code: newCode.toUpperCase(),
          title: newTitle,
          level: newLevel,
          semester: newSemester,
          totalStudents: 0,
          avgAttendance: 0,
          totalClasses: 0
        };
        setCourses([newCourseObj, ...courses]);
      }

      setShowModal(false);
      setNewCode('');
      setNewTitle('');
      fetchCoursesData();
    } catch (err) {
      setShowModal(false);
      fetchCoursesData();
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto font-sans">
      
      {/* Page Header */}
      <div className="flex items-center justify-between bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Lecturer Courses & Academic Levels</h2>
          <p className="text-xs text-slate-500 font-medium">Manage assigned courses and academic levels</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-[#003399] hover:bg-[#002673] text-white font-black rounded-xl text-xs flex items-center space-x-1.5 shadow transition-all transform hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Course</span>
        </button>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase">Total Courses</span>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{courses.length}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            <BookOpen className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase">Total Enrolled Students</span>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{summary.totalStudents}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase">Average Attendance</span>
            <h3 className="text-2xl font-black text-emerald-600 mt-1">{summary.avgAttendance}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <Percent className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase">Total Classes</span>
            <h3 className="text-2xl font-black text-amber-600 mt-1">{summary.totalClasses}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#071933] text-white text-xs font-extrabold uppercase tracking-wider">
              <th className="py-3.5 px-4">Code</th>
              <th className="py-3.5 px-4">Course Title</th>
              <th className="py-3.5 px-4">Academic Level</th>
              <th className="py-3.5 px-4">Semester</th>
              <th className="py-3.5 px-4">Enrolled Students</th>
              <th className="py-3.5 px-4">Average Attendance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-800 bg-white">
            {courses.map((course) => (
              <tr key={course.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-4 px-4 font-black text-[#003399]">{course.code}</td>
                <td className="py-4 px-4 font-bold text-slate-900">{course.title}</td>
                <td className="py-4 px-4">
                  <span className="inline-block px-2.5 py-0.5 bg-blue-100 text-blue-900 text-[10px] font-black rounded">
                    {course.level || 'HND1'}
                  </span>
                </td>
                <td className="py-4 px-4 text-slate-600">{course.semester}</td>
                <td className="py-4 px-4 font-bold text-slate-800">{course.totalStudents || 0} Students</td>
                <td className="py-4 px-4 font-extrabold text-emerald-600">{course.avgAttendance || 0}%</td>
              </tr>
            ))}

            {courses.length === 0 && (
              <tr>
                <td colSpan="6" className="py-12 text-center text-slate-400 italic font-medium bg-white">
                  <div>
                    <p className="text-sm font-bold text-slate-700 not-italic">No courses created yet.</p>
                    <p className="text-xs text-slate-400 mt-1">Click "+ Add New Course" at the top right to register your first course.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add New Course Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-7 max-w-md w-full shadow-2xl space-y-4 border border-slate-100 animate-in fade-in zoom-in duration-200">
            <h3 className="text-xl font-extrabold text-[#071933]">
              Add New Course
            </h3>

            <form onSubmit={handleAddCourse} className="space-y-4">
              
              {/* Course Code */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Course Code</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SWD311"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399]"
                />
              </div>

              {/* Course Title */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Course Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Software Engineering"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399]"
                />
              </div>

              {/* Academic Level Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Academic Level</label>
                <select
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399] bg-slate-50/50 font-bold"
                >
                  <option value="ND1">ND1 (National Diploma 1st Year)</option>
                  <option value="ND2">ND2 (National Diploma 2nd Year)</option>
                  <option value="HND1">HND1 (Higher National Diploma 1st Year)</option>
                  <option value="HND2">HND2 (Higher National Diploma 2nd Year)</option>
                </select>
              </div>

              {/* Semester Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Semester</label>
                <select
                  value={newSemester}
                  onChange={(e) => setNewSemester(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399] bg-slate-50/50 font-bold"
                >
                  <option value="1st Semester">1st Semester</option>
                  <option value="2nd Semester">2nd Semester</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-xs font-extrabold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#003399] hover:bg-[#002673] text-white text-xs font-black rounded-xl shadow-md transition-all"
                >
                  Save Course
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
