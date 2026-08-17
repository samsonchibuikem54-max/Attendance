const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5001;

// Permissive CORS
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// CSP Headers
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "*");
  res.setHeader("Content-Security-Policy", "default-src * 'unsafe-inline' 'unsafe-eval' data: blob:; connect-src *;");
  next();
});

app.use(express.json());

// Handle Chrome DevTools probe endpoint
app.get('/.well-known/appspecific/com.chrome.devtools.json', (req, res) => {
  res.json({ workspace: { root: "/" } });
});

// Handle favicon
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Federal Polytechnic Oko Attendance Management System API is running' });
});

// Auth Routes (Multi-User Login: Lecturer & Admin)
app.post('/api/auth/login', (req, res) => {
  const { email, password, role } = req.body;
  if (role === 'ADMIN' || (email && email.includes('admin'))) {
    res.json({
      success: true,
      token: 'demo-jwt-token-admin-99',
      user: db.adminUser
    });
  } else if (email && password) {
    // Find lecturer by email or return active lecturer profile
    const matchedLec = db.lecturers.find(l => l.email.toLowerCase() === email.toLowerCase()) || db.lecturer;
    res.json({
      success: true,
      token: `demo-jwt-token-lecturer-${matchedLec.id}`,
      user: matchedLec
    });
  } else {
    res.status(400).json({ success: false, message: 'Email and password are required' });
  }
});

app.post('/api/auth/register', (req, res) => {
  const { fullName, email, password, role, department } = req.body;
  if (fullName && email && password) {
    if (role === 'ADMIN') {
      db.adminUser.name = fullName.toUpperCase();
      db.adminUser.email = email;
      return res.json({ success: true, user: db.adminUser });
    } else {
      const newLec = db.addLecturer(fullName, 'Lecturer', department || 'Software Department', email, '');
      return res.json({ success: true, user: newLec });
    }
  } else {
    res.status(400).json({ success: false, message: 'All fields are required' });
  }
});

// ADMIN ENDPOINTS
app.get('/api/admin/overview', (req, res) => {
  res.json({
    admin: db.adminUser,
    globalStats: db.getAdminGlobalStats(),
    lecturers: db.lecturers,
    courses: db.courses,
    departments: db.departments
  });
});

app.post('/api/admin/lecturers', (req, res) => {
  const { name, title, department, email, courseCode } = req.body;
  if (!name || !email) {
    return res.status(400).json({ success: false, message: 'Name and Email are required' });
  }
  const newLec = db.addLecturer(name, title, department, email, courseCode);
  res.status(201).json({ success: true, lecturer: newLec, lecturers: db.lecturers });
});

// Dashboard & Session Data
app.get('/api/dashboard', (req, res) => {
  let courseCode = (req.query.course || '').trim();
  const level = req.query.level || 'HND1';
  const dateStr = req.query.date || '2026-08-17';

  if (!courseCode && db.courses.length > 0) {
    courseCode = db.courses[0].code;
  }

  const courseObj = db.courses.find(c => c.code === courseCode) || db.courses[0] || null;
  const stats = db.getStats(courseCode, level, dateStr);
  const session = db.getSession(courseCode, level, dateStr);
  const recordedDates = db.getRecordedDates(courseCode);

  res.json({
    stats,
    courseInfo: {
      courseCode: courseObj ? courseObj.code : '',
      courseTitle: courseObj ? courseObj.title : '',
      department: courseObj ? (courseObj.department || 'Software Department') : 'Software Department',
      level: courseObj ? courseObj.level : level,
      lecturer: courseObj ? courseObj.lecturer : 'MR IB',
      semester: courseObj ? courseObj.semester : '1st Semester',
      date: dateStr,
      isLocked: session ? session.isLocked : false
    },
    recordedDates,
    courses: db.courses,
    departments: db.departments,
    academicLevels: db.academicLevels,
    lecturers: db.lecturers
  });
});

// Student Management & Attendance
app.get('/api/students', (req, res) => {
  let courseCode = (req.query.course || '').trim();
  const level = req.query.level || 'HND1';
  const dateStr = req.query.date || '2026-08-17';
  const search = (req.query.search || '').toLowerCase();
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;

  if (!courseCode && db.courses.length > 0) {
    courseCode = db.courses[0].code;
  }

  const session = db.getSession(courseCode, level, dateStr);
  let filtered = session ? session.students : [];

  if (search) {
    filtered = filtered.filter(s =>
      s.name.toLowerCase().includes(search) || s.matric.toLowerCase().includes(search)
    );
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginatedStudents = filtered.slice(startIndex, startIndex + limit);

  res.json({
    students: paginatedStudents,
    total,
    page,
    totalPages,
    stats: db.getStats(courseCode, level, dateStr),
    isLocked: session ? session.isLocked : false
  });
});

app.post('/api/students', (req, res) => {
  const { name, matric, course = 'SWD311', level = 'HND1', date = '2026-08-17', department } = req.body;
  if (!name || !matric) {
    return res.status(400).json({ success: false, message: 'Student Name and Matric Number are required' });
  }
  const newStudent = db.addStudent(course, level, date, name, matric, department);
  res.status(201).json({ success: true, student: newStudent, stats: db.getStats(course, level, date) });
});

app.patch('/api/students/:id/toggle', (req, res) => {
  const { id } = req.params;
  const course = req.body.course || req.query.course || 'SWD311';
  const level = req.body.level || req.query.level || 'HND1';
  const date = req.body.date || req.query.date || '2026-08-17';

  const updatedStudent = db.toggleStudentAttendance(course, level, date, id);
  if (!updatedStudent) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }
  res.json({ success: true, student: updatedStudent, stats: db.getStats(course, level, date) });
});

app.delete('/api/students/:id', (req, res) => {
  const { id } = req.params;
  const course = req.query.course || 'SWD311';
  const level = req.query.level || 'HND1';
  const date = req.query.date || '2026-08-17';

  db.deleteStudent(course, level, date, id);
  res.json({ success: true, stats: db.getStats(course, level, date) });
});

// GRADEBOOK & MARKS RECORDING ENDPOINTS
app.get('/api/grades', (req, res) => {
  const courseCode = req.query.course || 'SWD311';
  const gradebook = db.getGradebook(courseCode);
  res.json({ courseCode, gradebook });
});

app.patch('/api/grades/:studentId', (req, res) => {
  const { studentId } = req.params;
  const { courseCode = 'SWD311', ca1, ca2, exam } = req.body;

  const updatedStudent = db.updateStudentGrades(courseCode, studentId, ca1, ca2, exam);
  if (!updatedStudent) {
    return res.status(404).json({ success: false, message: 'Student grade record not found' });
  }
  res.json({ success: true, gradebook: db.getGradebook(courseCode) });
});

// Quick Actions
app.post('/api/students/mark-all-present', (req, res) => {
  const course = req.body.course || 'SWD311';
  const level = req.body.level || 'HND1';
  const date = req.body.date || '2026-08-17';

  const stats = db.markAllPresent(course, level, date);
  res.json({ success: true, stats, message: 'All students marked present' });
});

app.post('/api/students/clear-attendance', (req, res) => {
  const course = req.body.course || 'SWD311';
  const level = req.body.level || 'HND1';
  const date = req.body.date || '2026-08-17';

  const stats = db.clearAttendance(course, level, date);
  res.json({ success: true, stats, message: 'Attendance cleared' });
});

app.post('/api/students/toggle-lock', (req, res) => {
  const course = req.body.course || 'SWD311';
  const level = req.body.level || 'HND1';
  const date = req.body.date || '2026-08-17';

  const isLocked = db.toggleLock(course, level, date);
  res.json({ success: true, isLocked, message: isLocked ? 'Attendance Locked' : 'Attendance Unlocked' });
});

// Courses API
app.get('/api/courses', (req, res) => {
  res.json({
    courses: db.courses,
    summary: {
      totalCourses: db.courses.length,
      totalStudents: 173,
      avgAttendance: '72%',
      totalClasses: 32
    }
  });
});

app.post('/api/courses', (req, res) => {
  const { code, title, department, level, semester, lecturerName } = req.body;
  if (!code || !title) {
    return res.status(400).json({ success: false, message: 'Course Code and Course Title are required' });
  }
  const result = db.addCourse(code, title, department, level, semester, lecturerName);
  res.status(201).json({ success: true, course: result.course, courses: db.courses });
});

// Reports Data
app.get('/api/reports', (req, res) => {
  const course = req.query.course || 'SWD311';
  const level = req.query.level || 'HND1';
  const date = req.query.date || '2026-08-17';
  const stats = db.getStats(course, level, date);

  res.json({
    attendanceOverview: [
      { name: 'Present', value: stats.present, percentage: stats.attendanceRate, color: '#10B981' },
      { name: 'Absent', value: stats.absent, percentage: 100 - stats.attendanceRate, color: '#EF4444' }
    ],
    attendanceTrend: [
      { date: '01 Aug', Present: 85, Absent: 15 },
      { date: '08 Aug', Present: 78, Absent: 22 },
      { date: '15 Aug', Present: 92, Absent: 8 },
      { date: '17 Aug', Present: stats.attendanceRate, Absent: 100 - stats.attendanceRate },
      { date: '22 Aug', Present: 88, Absent: 12 }
    ],
    coursePerformance: [
      { course: 'SWD311 (HND1)', attendance: 76 },
      { course: 'CSC401 (HND2)', attendance: 68 },
      { course: 'NCC314 (HND1)', attendance: 79 },
      { course: 'NET402 (HND2)', attendance: 82 }
    ]
  });
});

// Calendar Data
app.get('/api/calendar', (req, res) => {
  res.json({
    events: db.calendarEvents
  });
});

// Fallback 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`Federal Polytechnic Oko Attendance Server running on port ${PORT}`);
});
