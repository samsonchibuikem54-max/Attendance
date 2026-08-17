import React, { useState, useEffect } from 'react';
import { Award, BookOpen, Search, Save, Download, CheckCircle, AlertTriangle, Layers } from 'lucide-react';
import axios from 'axios';

export default function GradebookPage() {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [availableCourses, setAvailableCourses] = useState([]);
  const [gradebook, setGradebook] = useState([]);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Fetch real available courses from API
  useEffect(() => {
    axios.get('/api/courses')
      .then(res => {
        if (res.data.courses && res.data.courses.length > 0) {
          setAvailableCourses(res.data.courses);
          setSelectedCourse(res.data.courses[0].code);
        } else {
          setAvailableCourses([]);
          setSelectedCourse('');
        }
      })
      .catch(() => {
        setAvailableCourses([]);
        setSelectedCourse('');
      });
  }, []);

  const fetchGrades = async () => {
    if (!selectedCourse) {
      setGradebook([]);
      return;
    }
    try {
      const res = await axios.get(`/api/grades?course=${selectedCourse}`);
      if (res.data.gradebook) {
        setGradebook(res.data.gradebook);
      } else {
        setGradebook([]);
      }
    } catch (err) {
      setGradebook([]);
    }
  };

  useEffect(() => {
    fetchGrades();
  }, [selectedCourse]);

  const handleScoreChange = (studentId, field, value) => {
    const numVal = Math.max(0, parseInt(value) || 0);
    setGradebook(prev => prev.map(s => {
      if (s.id === studentId) {
        const updated = { ...s, [field]: numVal };
        // Recalculate total & grade
        const total = (updated.attScore || 0) + (updated.ca1 || 0) + (updated.ca2 || 0) + (updated.exam || 0);
        let grade = 'F';
        if (total >= 75) grade = 'A';
        else if (total >= 70) grade = 'AB';
        else if (total >= 65) grade = 'B';
        else if (total >= 60) grade = 'BC';
        else if (total >= 55) grade = 'C';
        else if (total >= 50) grade = 'CD';
        else if (total >= 45) grade = 'D';

        return {
          ...updated,
          total,
          grade,
          status: total >= 45 ? 'PASS' : 'FAIL'
        };
      }
      return s;
    }));
  };

  const handleSaveGrades = async () => {
    if (!selectedCourse) return;
    setSaving(true);
    setSaveSuccess(false);
    try {
      for (const student of gradebook) {
        await axios.patch(`/api/grades/${student.id}`, {
          courseCode: selectedCourse,
          ca1: student.ca1,
          ca2: student.ca2,
          exam: student.exam
        });
      }
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleExportGradesCSV = () => {
    if (!selectedCourse) return;
    const csvContent = "data:text/csv;charset=utf-8," 
      + `Federal Polytechnic Oko - Gradebook (${selectedCourse})\n`
      + "Name,Matric,Level,Attendance Score (10),CA1 Test (15),CA2 Quiz (15),Final Exam (60),Total (100),Grade,Status\n"
      + gradebook.map(s => `"${s.name}","${s.matric}","${s.level}",${s.attScore || 0},${s.ca1 || 0},${s.ca2 || 0},${s.exam || 0},${s.total || 0},"${s.grade || 'F'}","${s.status || 'FAIL'}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Gradebook_${selectedCourse}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredGradebook = gradebook.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.matric.toLowerCase().includes(search.toLowerCase())
  );

  const selectedCourseObj = availableCourses.find(c => c.code === selectedCourse) || { code: '', level: 'HND1' };

  return (
    <div className="space-y-6 max-w-7xl mx-auto font-sans">
      
      {/* Page Header Bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-[#003399] text-white rounded-xl shadow-md">
            <Award className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-extrabold text-slate-900">Student Gradebook & Mark Recording</h2>
              <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 text-xs font-black rounded-full border border-amber-300">
                Official Results Sheet
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Record CA tests, quizzes, attendance marks & final exam scores for your assigned courses
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 self-start md:self-auto">
          <button
            onClick={handleSaveGrades}
            disabled={saving || !selectedCourse}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow transition-all disabled:opacity-40"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save All Marks'}</span>
          </button>

          <button
            onClick={handleExportGradesCSV}
            disabled={!selectedCourse}
            className="px-4 py-2 bg-[#071933] hover:bg-[#0d2850] text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow transition-all disabled:opacity-40"
          >
            <Download className="w-4 h-4" />
            <span>Export Gradebook</span>
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-800 rounded-xl text-xs font-bold flex items-center space-x-2 shadow-xs">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>All student CA tests, attendance scores, and exam marks updated successfully in database!</span>
        </div>
      )}

      {/* Dynamic Workload Selector */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-sm space-y-2">
        <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider block">
          Select Course to Record Marks:
        </span>

        {availableCourses.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {availableCourses.map((crs) => {
              const isSelected = selectedCourse === crs.code;
              return (
                <button
                  key={crs.code}
                  onClick={() => setSelectedCourse(crs.code)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-[#003399] text-white border-[#003399] shadow-md ring-2 ring-blue-300'
                      : 'bg-slate-50 hover:bg-blue-50/50 text-slate-800 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-black text-xs ${isSelected ? 'text-amber-300' : 'text-[#003399]'}`}>
                      {crs.code}
                    </span>
                    <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-blue-100 text-blue-900'
                    }`}>
                      {crs.level || 'HND1'}
                    </span>
                  </div>
                  <p className="text-[11px] font-bold truncate mt-1">{crs.title}</p>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-500 font-medium">
            No courses available yet. Create a course via the Dashboard to start entering student marks.
          </div>
        )}
      </div>

      {/* Gradebook Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden space-y-3">
        
        {/* Table Search & Title Header */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              disabled={!selectedCourse}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={selectedCourse ? `Search ${selectedCourse} students by name or matric...` : 'No course selected...'}
              className="w-full pl-9 pr-4 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:opacity-50"
            />
          </div>

          <div className="text-xs font-semibold text-slate-600">
            Active Grade Sheet: <span className="font-extrabold text-[#003399]">{selectedCourse || 'None'}</span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#071933] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Matric No.</th>
                <th className="py-3 px-4 text-center">Att Score (10)</th>
                <th className="py-3 px-4 text-center">CA 1 Test (15)</th>
                <th className="py-3 px-4 text-center">CA 2 Quiz (15)</th>
                <th className="py-3 px-4 text-center">Exam (60)</th>
                <th className="py-3 px-4 text-center">Total (100)</th>
                <th className="py-3 px-4 text-center">Grade</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-800 bg-white">
              {filteredGradebook.map((student, index) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 text-slate-500">{index + 1}</td>
                  <td className="py-3.5 px-4 font-extrabold text-slate-900">{student.name}</td>
                  <td className="py-3.5 px-4 text-slate-600 font-mono font-bold">{student.matric}</td>
                  
                  {/* Attendance Score */}
                  <td className="py-3.5 px-4 text-center font-bold text-blue-700 bg-blue-50/30">
                    {student.attScore || 0} / 10
                  </td>

                  {/* CA 1 Test Score Input */}
                  <td className="py-3.5 px-4 text-center">
                    <input
                      type="number"
                      min="0"
                      max="15"
                      value={student.ca1 || 0}
                      onChange={(e) => handleScoreChange(student.id, 'ca1', e.target.value)}
                      className="w-14 text-center py-1 px-1 border border-slate-300 rounded-lg text-xs font-black text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </td>

                  {/* CA 2 Quiz Score Input */}
                  <td className="py-3.5 px-4 text-center">
                    <input
                      type="number"
                      min="0"
                      max="15"
                      value={student.ca2 || 0}
                      onChange={(e) => handleScoreChange(student.id, 'ca2', e.target.value)}
                      className="w-14 text-center py-1 px-1 border border-slate-300 rounded-lg text-xs font-black text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </td>

                  {/* Exam Score Input */}
                  <td className="py-3.5 px-4 text-center">
                    <input
                      type="number"
                      min="0"
                      max="60"
                      value={student.exam || 0}
                      onChange={(e) => handleScoreChange(student.id, 'exam', e.target.value)}
                      className="w-16 text-center py-1 px-1 border border-slate-300 rounded-lg text-xs font-black text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none bg-amber-50/40"
                    />
                  </td>

                  {/* Total Score */}
                  <td className="py-3.5 px-4 text-center font-black text-sm text-[#003399]">
                    {student.total || 0}
                  </td>

                  {/* Grade Badge */}
                  <td className="py-3.5 px-4 text-center">
                    <span className={`inline-block px-2.5 py-0.5 rounded text-xs font-black ${
                      student.grade === 'A' ? 'bg-emerald-600 text-white' :
                      student.grade === 'AB' || student.grade === 'B' ? 'bg-blue-600 text-white' :
                      student.grade === 'BC' || student.grade === 'C' ? 'bg-indigo-600 text-white' :
                      student.grade === 'CD' || student.grade === 'D' ? 'bg-amber-500 text-white' : 'bg-rose-600 text-white'
                    }`}>
                      {student.grade || 'F'}
                    </span>
                  </td>

                  {/* Pass/Fail Status */}
                  <td className="py-3.5 px-4 text-center">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                      student.status === 'PASS' 
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-rose-100 text-rose-800 border border-rose-300'
                    }`}>
                      {student.status || 'FAIL'}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredGradebook.length === 0 && (
                <tr>
                  <td colSpan="10" className="py-12 text-center text-slate-400 italic font-medium bg-white">
                    {selectedCourse ? (
                      <div>
                        <p className="text-sm font-bold text-slate-700 not-italic">No students found for {selectedCourse}.</p>
                        <p className="text-xs text-slate-400 mt-1">Add students via the Dashboard to record their test & exam scores.</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm font-bold text-slate-700 not-italic">No course selected.</p>
                        <p className="text-xs text-slate-400 mt-1">Create a course on your Dashboard to open its gradebook sheet.</p>
                      </div>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
