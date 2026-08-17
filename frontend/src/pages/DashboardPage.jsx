import React, { useState, useEffect } from 'react';
import { 
  Users, 
  CheckCircle2, 
  UserX, 
  Percent, 
  Calendar as CalendarIcon, 
  Search, 
  Plus, 
  RotateCcw, 
  Lock, 
  Unlock, 
  Download, 
  Trash2,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  X,
  GraduationCap,
  Building2,
  FolderPlus,
  Sparkles
} from 'lucide-react';
import axios from 'axios';

export default function DashboardPage() {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('HND1');
  const [selectedDepartment, setSelectedDepartment] = useState('Software Department');
  const [selectedDate, setSelectedDate] = useState('2026-08-17');

  const [availableCourses, setAvailableCourses] = useState([]);
  const [stats, setStats] = useState({
    totalStudents: 0,
    present: 0,
    absent: 0,
    attendanceRate: 0
  });

  const [courseInfo, setCourseInfo] = useState({
    courseCode: '',
    courseTitle: '',
    department: 'Software Department',
    level: 'HND1',
    lecturer: 'MR IB',
    semester: '1st Semester',
    date: '2026-08-17',
    isLocked: false
  });

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalStudentsCount, setTotalStudentsCount] = useState(0);
  
  // Modal states
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [showAddCourseModal, setShowAddCourseModal] = useState(false);

  // New Course Form
  const [newCode, setNewCode] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newLevel, setNewLevel] = useState('HND1');
  const [newDepartment, setNewDepartment] = useState('Software Department');
  const [newSemester, setNewSemester] = useState('1st Semester');

  // New Student Form
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentMatric, setNewStudentMatric] = useState('');

  const fetchData = async () => {
    try {
      const dashRes = await axios.get(`/api/dashboard?course=${selectedCourse}&level=${encodeURIComponent(selectedLevel)}&date=${selectedDate}`);
      if (dashRes.data.courses) {
        setAvailableCourses(dashRes.data.courses);
        if (dashRes.data.courses.length > 0 && !selectedCourse) {
          setSelectedCourse(dashRes.data.courses[0].code);
          setSelectedLevel(dashRes.data.courses[0].level || 'HND1');
        }
      }
      if (dashRes.data.stats) setStats(dashRes.data.stats);
      if (dashRes.data.courseInfo && selectedCourse) setCourseInfo(dashRes.data.courseInfo);

      if (selectedCourse) {
        const studRes = await axios.get(`/api/students?course=${selectedCourse}&level=${encodeURIComponent(selectedLevel)}&date=${selectedDate}&search=${encodeURIComponent(search)}&page=${page}&limit=5`);
        setStudents(studRes.data.students);
        setTotalPages(studRes.data.totalPages || 1);
        setTotalStudentsCount(studRes.data.total || 0);
      } else {
        setStudents([]);
        setTotalStudentsCount(0);
      }
    } catch (err) {
      console.warn("Using fallback data", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedCourse, selectedLevel, selectedDate, search, page]);

  const handleCourseChange = (code) => {
    setSelectedCourse(code);
    const crs = availableCourses.find(c => c.code === code);
    if (crs) {
      if (crs.level) setSelectedLevel(crs.level);
      if (crs.department) setSelectedDepartment(crs.department);
    }
    setPage(1);
  };

  const handleCreateCourseSubmit = async (e) => {
    e.preventDefault();
    if (!newCode || !newTitle) return;

    try {
      const res = await axios.post('/api/courses', {
        code: newCode,
        title: newTitle,
        department: newDepartment,
        level: newLevel,
        semester: newSemester
      });

      if (res.data.courses) setAvailableCourses(res.data.courses);
      setSelectedCourse(newCode.toUpperCase().trim());
      setSelectedLevel(newLevel);
      setSelectedDepartment(newDepartment);

      setShowAddCourseModal(false);
      setNewCode('');
      setNewTitle('');
      fetchData();
    } catch (err) {
      setShowAddCourseModal(false);
    }
  };

  const handleToggleAttendance = async (id) => {
    try {
      const res = await axios.patch(`/api/students/${id}/toggle`, { course: selectedCourse, level: selectedLevel, date: selectedDate });
      if (res.data.stats) setStats(res.data.stats);
      fetchData();
    } catch (err) {
      setStudents(prev => prev.map(s => {
        if (s.id === id) {
          return { ...s, status: s.status === 'Present' ? 'Absent' : 'Present' };
        }
        return s;
      }));
    }
  };

  const handleAddStudentSubmit = async (e) => {
    e.preventDefault();
    if (!newStudentName || !newStudentMatric || !selectedCourse) return;
    try {
      await axios.post('/api/students', { 
        name: newStudentName, 
        matric: newStudentMatric, 
        course: selectedCourse, 
        level: selectedLevel, 
        date: selectedDate,
        department: selectedDepartment 
      });
      setNewStudentName('');
      setNewStudentMatric('');
      setShowAddStudentModal(false);
      fetchData();
    } catch (err) {
      setShowAddStudentModal(false);
      fetchData();
    }
  };

  const handleMarkAllPresent = async () => {
    try {
      const res = await axios.post('/api/students/mark-all-present', { course: selectedCourse, level: selectedLevel, date: selectedDate });
      if (res.data.stats) setStats(res.data.stats);
      fetchData();
    } catch (err) {
      setStudents(prev => prev.map(s => ({ ...s, status: 'Present' })));
    }
  };

  const handleClearAttendance = async () => {
    try {
      const res = await axios.post('/api/students/clear-attendance', { course: selectedCourse, level: selectedLevel, date: selectedDate });
      if (res.data.stats) setStats(res.data.stats);
      fetchData();
    } catch (err) {
      setStudents(prev => prev.map(s => ({ ...s, status: 'Absent' })));
    }
  };

  const handleToggleLock = async () => {
    try {
      const res = await axios.post('/api/students/toggle-lock', { course: selectedCourse, level: selectedLevel, date: selectedDate });
      setCourseInfo(prev => ({ ...prev, isLocked: res.data.isLocked }));
    } catch (err) {
      setCourseInfo(prev => ({ ...prev, isLocked: !prev.isLocked }));
    }
  };

  const handleExportCSV = () => {
    if (!selectedCourse) return;
    const csvContent = "data:text/csv;charset=utf-8," 
      + `Course: ${selectedCourse}, Level: ${selectedLevel}, Department: ${selectedDepartment}, Date: ${selectedDate}\n`
      + "Name,Matric,Department,Level,Status,Attendance %\n"
      + students.map(s => `"${s.name}","${s.matric}","${s.department || selectedDepartment}","${s.level}",${s.status},${s.attendanceRate}%`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${selectedCourse}_Attendance_${selectedDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDeleteStudent = async (id) => {
    if (window.confirm(`Remove student from ${selectedCourse} roster?`)) {
      try {
        await axios.delete(`/api/students/${id}?course=${selectedCourse}&level=${encodeURIComponent(selectedLevel)}&date=${selectedDate}`);
        fetchData();
      } catch (err) {
        setStudents(prev => prev.filter(s => s.id !== id));
      }
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8 font-sans">
      
      {/* 1. Reflecting Flash Blue & Yellow Header Banner */}
      <div className="bg-gradient-to-r from-[#1E40AF] via-[#1D4ED8] to-[#071933] text-white rounded-3xl p-6 shadow-xl border border-blue-500/30 relative overflow-hidden">
        
        {/* Subtle Yellow Reflection Glow */}
        <div className="absolute -top-10 -right-10 w-72 h-72 bg-yellow-400/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          
          {/* Left: Active Course Identity */}
          <div className="flex items-start space-x-4">
            <div className="p-4 bg-gradient-to-br from-yellow-400 to-amber-500 text-blue-950 rounded-2xl shadow-lg flex-shrink-0">
              <BookOpen className="w-7 h-7 font-black" />
            </div>
            <div>
              {availableCourses.length > 0 ? (
                <>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white drop-shadow-xs">
                      {courseInfo.courseCode || selectedCourse} — {courseInfo.courseTitle || 'Course Management'}
                    </h1>
                    <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-amber-400 text-blue-950 text-xs font-black rounded-full shadow-md border border-yellow-300">
                      Level: {selectedLevel}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-blue-100 font-semibold mt-2.5">
                    <span className="flex items-center space-x-1.5 bg-white/10 px-2.5 py-1 rounded-lg backdrop-blur-xs">
                      <GraduationCap className="w-4 h-4 text-yellow-300" />
                      <span>Lecturer: <strong className="text-white">{courseInfo.lecturer}</strong></span>
                    </span>
                    <span className="flex items-center space-x-1.5 bg-white/10 px-2.5 py-1 rounded-lg backdrop-blur-xs">
                      <Building2 className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Dept: <strong className="text-white">{selectedDepartment}</strong></span>
                    </span>
                  </div>
                </>
              ) : (
                <div>
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                    Welcome to Federal Poly Oko Attendance Portal
                  </h1>
                  <p className="text-xs text-blue-200 mt-1 font-medium">
                    No courses created yet. Click "+ Add New Course" to kickstart your class roster!
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Controls & Course Creation */}
          <div className="flex items-center space-x-3">
            
            {availableCourses.length > 0 && (
              <div className="bg-[#05152B]/80 backdrop-blur-md p-3 rounded-2xl border border-blue-400/40 flex flex-wrap items-center gap-3">
                
                {/* Course Selector */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-black text-yellow-300 uppercase tracking-wider">Select Course</label>
                  <select
                    value={selectedCourse}
                    onChange={(e) => handleCourseChange(e.target.value)}
                    className="px-3 py-1.5 bg-[#091F3C] border border-blue-500/50 rounded-xl text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  >
                    {availableCourses.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} - {c.title} ({c.level})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Level Selector */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-black text-yellow-300 uppercase tracking-wider">Academic Level</label>
                  <select
                    value={selectedLevel}
                    onChange={(e) => { setSelectedLevel(e.target.value); setPage(1); }}
                    className="px-3 py-1.5 bg-[#091F3C] border border-blue-500/50 rounded-xl text-xs font-bold text-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  >
                    <option value="ND1">ND1</option>
                    <option value="ND2">ND2</option>
                    <option value="HND1">HND1</option>
                    <option value="HND2">HND2</option>
                  </select>
                </div>

              </div>
            )}

            <button
              onClick={() => setShowAddCourseModal(true)}
              className="px-4.5 py-2.5 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-blue-950 font-black text-xs rounded-2xl shadow-lg transition-all flex items-center space-x-1.5 transform hover:scale-[1.02]"
            >
              <FolderPlus className="w-4 h-4" />
              <span>+ Add New Course</span>
            </button>

          </div>

        </div>
      </div>

      {/* 2. Reflecting Flash Blue & Yellow Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Enrolled Card - Flash Blue Top Reflecting Bar */}
        <div className="bg-white border-t-4 border-t-blue-600 border-x border-b border-slate-200/90 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Enrolled Students</p>
              <h3 className="text-3xl font-black text-slate-900 mt-1.5">{stats.totalStudents}</h3>
              <p className="text-[11px] font-bold text-blue-600 mt-1">Active Roster</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Present Today Card */}
        <div className="bg-white border-t-4 border-t-emerald-600 border-x border-b border-slate-200/90 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Present Today</p>
              <h3 className="text-3xl font-black text-slate-900 mt-1.5">{stats.present}</h3>
              <p className="text-[11px] font-bold text-emerald-600 mt-1">Attendance Count</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Absent Today Card */}
        <div className="bg-white border-t-4 border-t-rose-600 border-x border-b border-slate-200/90 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Absent Today</p>
              <h3 className="text-3xl font-black text-slate-900 mt-1.5">{stats.absent}</h3>
              <p className="text-[11px] font-bold text-rose-600 mt-1">Absentees</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <UserX className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Attendance Rate Card - Yellow Reflecting Top Bar */}
        <div className="bg-white border-t-4 border-t-amber-400 border-x border-b border-slate-200/90 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Attendance Rate</p>
              <h3 className="text-3xl font-black text-blue-900 mt-1.5">{stats.attendanceRate}%</h3>
              <p className="text-[11px] font-bold text-amber-600 mt-1">Turnout Rating</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Percent className="w-6 h-6" />
            </div>
          </div>
        </div>

      </div>

      {/* 3. Flash Blue Header Table Sheet */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden space-y-3">
        
        {/* Action Toolbar Header */}
        <div className="p-4 bg-slate-50/80 border-b border-slate-200/80 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative w-full md:max-w-md">
            <Search className="w-4 h-4 text-blue-600 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              disabled={!selectedCourse}
              placeholder={selectedCourse ? `Search ${selectedCourse} students by name or matric...` : 'Create a course to search students...'}
              className="w-full pl-10 pr-4 py-2 text-xs border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white font-semibold text-slate-900 shadow-xs"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
            
            <button
              onClick={() => setShowAddStudentModal(true)}
              disabled={!selectedCourse}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black rounded-xl text-xs flex items-center space-x-1.5 shadow-md transition-all transform hover:scale-[1.02] disabled:opacity-40"
            >
              <Plus className="w-4 h-4" />
              <span>Add Student</span>
            </button>

            <button
              onClick={handleMarkAllPresent}
              disabled={!selectedCourse}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl text-xs flex items-center space-x-1 shadow-xs transition-all disabled:opacity-40"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Mark All Present</span>
            </button>

            <button
              onClick={handleClearAttendance}
              disabled={!selectedCourse}
              className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-xl text-xs flex items-center space-x-1 shadow-xs transition-all disabled:opacity-40"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>

            <button
              onClick={handleToggleLock}
              disabled={!selectedCourse}
              className={`px-3.5 py-2 font-black rounded-xl text-xs flex items-center space-x-1 transition-all shadow-xs disabled:opacity-40 ${
                courseInfo.isLocked ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-700 hover:bg-slate-800 text-white'
              }`}
            >
              {courseInfo.isLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
              <span>{courseInfo.isLocked ? 'Locked' : 'Lock Session'}</span>
            </button>

            <button
              onClick={handleExportCSV}
              disabled={!selectedCourse}
              className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs flex items-center space-x-1 shadow-xs transition-all disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>

          </div>

        </div>

        {/* Student Roster Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-[#1E40AF] to-[#071933] text-white text-xs font-extrabold uppercase tracking-wider">
                <th className="py-3.5 px-4">#</th>
                <th className="py-3.5 px-4">Student Name</th>
                <th className="py-3.5 px-4">Matric Number</th>
                <th className="py-3.5 px-4">Level & Department</th>
                <th className="py-3.5 px-4">Attendance Status</th>
                <th className="py-3.5 px-4">Turnout %</th>
                <th className="py-3.5 px-4 text-center">Toggle</th>
                <th className="py-3.5 px-4 text-center">Delete</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-800 bg-white">
              {students.map((student, index) => {
                const isPresent = student.status === 'Present';
                return (
                  <tr key={student.id} className="hover:bg-blue-50/40 transition-colors">
                    <td className="py-3.5 px-4 text-slate-400">{(page - 1) * 5 + index + 1}</td>
                    <td className="py-3.5 px-4 font-black text-slate-900">{student.name}</td>
                    <td className="py-3.5 px-4 text-blue-900 font-mono font-bold">{student.matric}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-0.5 bg-blue-600 text-white text-[10px] font-black rounded">
                        {student.level || selectedLevel} ({student.department || selectedDepartment})
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-black shadow-xs ${
                        isPresent ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-slate-700">{student.attendanceRate}%</td>
                    
                    <td className="py-3.5 px-4 text-center">
                      <button
                        onClick={() => handleToggleAttendance(student.id)}
                        disabled={courseInfo.isLocked}
                        className={`px-3 py-1 rounded-lg border text-xs font-black transition-all shadow-xs ${
                          isPresent ? 'bg-emerald-50 border-emerald-300 text-emerald-700 hover:bg-emerald-100' : 'bg-rose-50 border-rose-300 text-rose-700 hover:bg-rose-100'
                        }`}
                      >
                        Toggle
                      </button>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <button
                        onClick={() => handleDeleteStudent(student.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {students.length === 0 && (
                <tr>
                  <td colSpan="8" className="py-12 text-center text-slate-400 italic font-medium bg-white">
                    {selectedCourse ? (
                      <div>
                        <p className="text-sm font-bold text-slate-700 not-italic">No students added to {selectedCourse} roster yet.</p>
                        <p className="text-xs text-slate-400 mt-1">Click "+ Add Student" above to enroll students into this class.</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm font-bold text-slate-700 not-italic">Welcome to your new Attendance System!</p>
                        <p className="text-xs text-slate-400 mt-1">Click "+ Add New Course" at the top right to create your first class.</p>
                      </div>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 gap-3 bg-slate-50/50">
          <div>
            Showing <span className="font-bold">{totalStudentsCount > 0 ? (page - 1) * 5 + 1 : 0}</span> to <span className="font-bold">{Math.min(page * 5, totalStudentsCount)}</span> of <span className="font-bold">{totalStudentsCount}</span> enrolled students
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 border border-slate-300 rounded-lg hover:bg-slate-100 bg-white disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setPage(i + 1)}
                className={`w-7 h-7 font-black rounded-lg flex items-center justify-center transition-all ${
                  page === (i + 1) ? 'bg-blue-600 text-white shadow-md' : 'text-slate-700 hover:bg-slate-100 bg-white border border-slate-200'
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 border border-slate-300 rounded-lg hover:bg-slate-100 bg-white disabled:opacity-30"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Add New Course Modal */}
      {showAddCourseModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 border border-slate-100 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-[#071933]">
                Create New Course
              </h3>
              <button onClick={() => setShowAddCourseModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCourseSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Course Code</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. COM312"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Course Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Object-Oriented Programming"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Academic Level</label>
                  <select
                    value={newLevel}
                    onChange={(e) => setNewLevel(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl font-bold bg-slate-50/50"
                  >
                    <option value="ND1">ND1</option>
                    <option value="ND2">ND2</option>
                    <option value="HND1">HND1</option>
                    <option value="HND2">HND2</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Semester</label>
                  <select
                    value={newSemester}
                    onChange={(e) => setNewSemester(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl font-bold bg-slate-50/50"
                  >
                    <option value="1st Semester">1st Semester</option>
                    <option value="2nd Semester">2nd Semester</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Department Allocation</label>
                <select
                  value={newDepartment}
                  onChange={(e) => setNewDepartment(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl font-bold bg-blue-50/50 text-[#003399]"
                >
                  <option value="Software Department">Software Department</option>
                  <option value="Networking Department">Networking Department</option>
                </select>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddCourseModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#003399] hover:bg-[#002673] text-white text-xs font-bold rounded-xl shadow-sm"
                >
                  Save Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      {showAddStudentModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 border border-slate-100 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-[#071933]">
                Add Student to {selectedCourse} Roster
              </h3>
              <button onClick={() => setShowAddStudentModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStudentSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Student Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. OKAFOR EMMANUEL"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Matriculation Number</label>
                <input
                  type="text"
                  required
                  placeholder={`e.g. HND/${selectedCourse}/055`}
                  value={newStudentMatric}
                  onChange={(e) => setNewStudentMatric(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399]"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddStudentModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#003399] hover:bg-[#002673] text-white text-xs font-bold rounded-xl shadow-sm"
                >
                  Add Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
