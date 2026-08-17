// Federal Polytechnic Oko Attendance Management System - Clean Production Database Initialization

class Database {
  constructor() {
    this.adminUser = {
      id: 99,
      name: 'DR A. C. OKONKWO',
      title: 'HOD / System Administrator',
      role: 'ADMIN',
      department: 'School of Information Technology',
      email: 'admin@fedpolyoko.edu.ng',
      avatar: '/logo.jpg'
    };

    this.academicLevels = [
      { id: 'ND1', label: 'ND1 (National Diploma 1st Year)' },
      { id: 'ND2', label: 'ND2 (National Diploma 2nd Year)' },
      { id: 'HND1', label: 'HND1 (Higher National Diploma 1st Year)' },
      { id: 'HND2', label: 'HND2 (Higher National Diploma 2nd Year)' }
    ];

    this.departments = [
      { id: 'software', name: 'Software Department' },
      { id: 'networking', name: 'Networking Department' }
    ];

    // Clean Registered Lecturers Directory
    this.lecturers = [
      { 
        id: 1, 
        name: 'MR IB', 
        title: 'Senior Lecturer', 
        department: 'Software Department', 
        email: 'mrib@fedpolyoko.edu.ng', 
        coursesAssigned: [], 
        status: 'Active' 
      }
    ];

    this.lecturer = this.lecturers[0];

    // Clean Course Directory (Empty for fresh project setup)
    this.courses = [];

    // Clean Student Rosters per Course
    this.courseRosters = {};

    // Attendance Sessions store
    this.sessions = {};

    // Timetable Calendar Events
    this.calendarEvents = [];
  }

  // Dynamic Course Creation
  addCourse(code, title, department, level, semester, lecturerName) {
    const cleanCode = code.toUpperCase().trim();
    const newId = this.courses.length + 1;
    const newCourse = {
      id: newId,
      code: cleanCode,
      title: title,
      department: department || 'Software Department',
      level: level || 'HND1',
      semester: semester || '1st Semester',
      lecturer: lecturerName || 'MR IB',
      totalStudents: 0,
      avgAttendance: 0,
      totalClasses: 0
    };

    this.courses.unshift(newCourse);
    this.courseRosters[cleanCode] = [];
    this.initSession(cleanCode, level, '2026-08-17');

    return { course: newCourse };
  }

  initSession(courseCode, level, dateStr) {
    const key = `${courseCode}_${level}_${dateStr}`;
    if (!this.sessions[key]) {
      const roster = this.courseRosters[courseCode] || [];
      this.sessions[key] = {
        courseCode,
        level,
        date: dateStr,
        isLocked: false,
        students: roster.map((s) => ({
          ...s,
          level: level,
          status: 'Present'
        }))
      };
    }
    return this.sessions[key];
  }

  getSession(courseCode, level, dateStr) {
    if (!courseCode) {
      return {
        courseCode: 'N/A',
        level: level || 'HND1',
        date: dateStr,
        isLocked: false,
        students: []
      };
    }
    return this.initSession(courseCode, level, dateStr);
  }

  getRecordedDates(courseCode) {
    if (!courseCode) return [];
    const dates = Object.keys(this.sessions)
      .filter(k => k.startsWith(courseCode))
      .map(k => this.sessions[k].date);
    return Array.from(new Set(dates)).sort().reverse();
  }

  getStats(courseCode = '', level = 'HND1', dateStr = '2026-08-17') {
    if (!courseCode) {
      return { totalStudents: 0, present: 0, absent: 0, attendanceRate: 0, isLocked: false };
    }
    const session = this.getSession(courseCode, level, dateStr);
    const totalStudents = session.students.length;
    const present = session.students.filter(s => s.status === 'Present').length;
    const absent = totalStudents - present;
    const attendanceRate = totalStudents > 0 ? Math.round((present / totalStudents) * 100) : 0;

    return {
      totalStudents,
      present,
      absent,
      attendanceRate,
      isLocked: session.isLocked
    };
  }

  getGradebook(courseCode = '') {
    if (!courseCode) return [];
    const roster = this.courseRosters[courseCode] || [];
    return roster.map(s => {
      const attScore = Math.round((s.attendanceRate / 100) * 10);
      const ca1 = s.ca1 || 0;
      const ca2 = s.ca2 || 0;
      const exam = s.exam || 0;
      const total = attScore + ca1 + ca2 + exam;

      let grade = 'F';
      if (total >= 75) grade = 'A';
      else if (total >= 70) grade = 'AB';
      else if (total >= 65) grade = 'B';
      else if (total >= 60) grade = 'BC';
      else if (total >= 55) grade = 'C';
      else if (total >= 50) grade = 'CD';
      else if (total >= 45) grade = 'D';

      return {
        ...s,
        attScore,
        ca1,
        ca2,
        exam,
        total,
        grade,
        status: total >= 45 ? 'PASS' : 'FAIL'
      };
    });
  }

  updateStudentGrades(courseCode, studentId, ca1, ca2, exam) {
    const roster = this.courseRosters[courseCode];
    if (roster) {
      const student = roster.find(s => s.id === parseInt(studentId));
      if (student) {
        if (ca1 !== undefined) student.ca1 = parseInt(ca1);
        if (ca2 !== undefined) student.ca2 = parseInt(ca2);
        if (exam !== undefined) student.exam = parseInt(exam);
        return student;
      }
    }
    return null;
  }

  getAdminGlobalStats() {
    let totalStudentsCount = 0;
    Object.keys(this.courseRosters).forEach(c => {
      totalStudentsCount += this.courseRosters[c].length;
    });

    return {
      totalLecturers: this.lecturers.length,
      totalCourses: this.courses.length,
      totalEnrolledStudents: totalStudentsCount,
      overallAttendanceRate: 0,
      totalClassesConducted: 0
    };
  }

  addLecturer(name, title, department, email, courseCode) {
    const newId = this.lecturers.length + 1;
    const newLec = {
      id: newId,
      name: name.toUpperCase(),
      title: title || 'Lecturer',
      department: department || 'Software Department',
      email: email,
      coursesAssigned: courseCode ? [courseCode] : [],
      status: 'Active'
    };
    this.lecturers.push(newLec);
    return newLec;
  }

  toggleStudentAttendance(courseCode, level, dateStr, studentId) {
    const session = this.getSession(courseCode, level, dateStr);
    const student = session.students.find(s => s.id === parseInt(studentId));
    if (student) {
      student.status = student.status === 'Present' ? 'Absent' : 'Present';
      return student;
    }
    return null;
  }

  markAllPresent(courseCode, level, dateStr) {
    const session = this.getSession(courseCode, level, dateStr);
    session.students.forEach(s => s.status = 'Present');
    return this.getStats(courseCode, level, dateStr);
  }

  clearAttendance(courseCode, level, dateStr) {
    const session = this.getSession(courseCode, level, dateStr);
    session.students.forEach(s => s.status = 'Absent');
    return this.getStats(courseCode, level, dateStr);
  }

  toggleLock(courseCode, level, dateStr) {
    const session = this.getSession(courseCode, level, dateStr);
    session.isLocked = !session.isLocked;
    return session.isLocked;
  }

  addStudent(courseCode, level, dateStr, name, matric, department) {
    if (!this.courseRosters[courseCode]) {
      this.courseRosters[courseCode] = [];
    }
    const roster = this.courseRosters[courseCode];
    const newId = Date.now();
    const newStudent = {
      id: newId,
      name: name.toUpperCase(),
      matric: matric,
      department: department || 'Software Department',
      level: level,
      attendanceRate: 100,
      ca1: 0,
      ca2: 0,
      exam: 0
    };
    roster.unshift(newStudent);

    // Update course total count
    const crs = this.courses.find(c => c.code === courseCode);
    if (crs) crs.totalStudents = roster.length;

    const session = this.getSession(courseCode, level, dateStr);
    const newSessionStudent = { ...newStudent, status: 'Present' };
    session.students.unshift(newSessionStudent);

    return newSessionStudent;
  }

  deleteStudent(courseCode, level, dateStr, studentId) {
    const session = this.getSession(courseCode, level, dateStr);
    session.students = session.students.filter(s => s.id !== parseInt(studentId));
    if (this.courseRosters[courseCode]) {
      this.courseRosters[courseCode] = this.courseRosters[courseCode].filter(s => s.id !== parseInt(studentId));
      const crs = this.courses.find(c => c.code === courseCode);
      if (crs) crs.totalStudents = this.courseRosters[courseCode].length;
    }
    return true;
  }
}

module.exports = new Database();
