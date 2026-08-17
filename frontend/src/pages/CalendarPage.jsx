import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, BookOpen, Plus, MapPin, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

export default function CalendarPage() {
  // Current real-world date context (August 2026)
  const today = new Date(2026, 7, 17); // 17th August 2026
  
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 17));
  const [selectedDate, setSelectedDate] = useState(17);
  const [events, setEvents] = useState([
    { id: 1, code: 'SWD311', title: 'Software Engineering Lecture', date: '2026-08-18', day: 18, time: '09:00 AM - 11:00 AM', venue: 'Lab 3, Computer Dept', topic: 'Agile & Scrum Methodology' },
    { id: 2, code: 'CSC401', title: 'Database Systems Lab', date: '2026-08-19', day: 19, time: '11:30 AM - 01:30 PM', venue: 'Hall B, Main Campus', topic: 'SQL Joins & Indexing' },
    { id: 3, code: 'NCC314', title: 'Network & Communication', date: '2026-08-21', day: 21, time: '09:00 AM - 11:00 AM', venue: 'LT 1', topic: 'TCP/IP Architecture' },
    { id: 4, code: 'SWD311', title: 'Software Project Review', date: '2026-08-25', day: 25, time: '02:00 PM - 04:00 PM', venue: 'Software Engineering Studio', topic: 'Student Sprint Demos' },
    { id: 5, code: 'MGT102', title: 'Mobile App Development', date: '2026-08-28', day: 28, time: '10:00 AM - 12:00 PM', venue: 'Lab 1', topic: 'React Native State & Props' }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newCode, setNewCode] = useState('SWD311');
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('09:00 AM - 11:00 AM');
  const [newVenue, setNewVenue] = useState('Computer Lab');

  // Month navigation
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const year = currentDate.getFullYear();
  const monthIndex = currentDate.getMonth();
  const monthName = monthNames[monthIndex];

  // Calendar matrix calculation
  const firstDayOfWeek = new Date(year, monthIndex, 1).getDay(); // 0 = Sun
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === monthIndex;

  // Filter events for selected date or upcoming in month
  const selectedDateEvents = events.filter(e => e.day === selectedDate);

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!newTitle) return;
    const newEvent = {
      id: Date.now(),
      code: newCode,
      title: newTitle,
      date: `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}`,
      day: selectedDate,
      time: newTime,
      venue: newVenue,
      topic: 'Scheduled Lecture'
    };
    setEvents([...events, newEvent]);
    setShowAddModal(false);
    setNewTitle('');
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-extrabold text-gray-900">Lecturer Timetable & Calendar</h2>
            <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">
              Live Real-Time
            </span>
          </div>
          <p className="text-xs text-gray-500 font-medium mt-0.5">
            Today is <span className="font-bold text-gray-800">Monday, August 17, 2026</span>
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-[#003399] hover:bg-[#002673] text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Class for Aug {selectedDate}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Full Interactive Calendar */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-5">
          
          {/* Month & Year Navigation Bar */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <button 
              onClick={prevMonth}
              className="p-2 rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors flex items-center text-xs font-bold text-gray-700 space-x-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="text-center">
              <h3 className="text-lg font-extrabold text-gray-900 tracking-tight">
                {monthName} {year}
              </h3>
              <p className="text-[11px] font-semibold text-blue-600">
                {events.length} Classes Scheduled This Month
              </p>
            </div>

            <button 
              onClick={nextMonth}
              className="p-2 rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors flex items-center text-xs font-bold text-gray-700 space-x-1"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekdays Header */}
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-extrabold text-gray-400 uppercase tracking-wider">
            <span className="text-red-400">Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty slots before day 1 */}
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="h-14 rounded-xl bg-gray-50/40 border border-transparent"></div>
            ))}

            {/* Days in Month */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const dayNum = i + 1;
              const isToday = isCurrentMonth && today.getDate() === dayNum;
              const isSelected = selectedDate === dayNum;
              const dayEvents = events.filter(e => e.day === dayNum);
              const hasEvents = dayEvents.length > 0;

              return (
                <button
                  key={dayNum}
                  onClick={() => setSelectedDate(dayNum)}
                  className={`h-14 rounded-xl p-1 flex flex-col items-center justify-between relative font-bold text-xs transition-all border ${
                    isToday
                      ? 'bg-[#003399] text-white shadow-lg shadow-blue-900/30 border-[#003399] ring-2 ring-blue-300'
                      : isSelected
                      ? 'bg-blue-50 text-[#003399] border-[#003399]'
                      : 'bg-white text-gray-800 hover:bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="w-full flex items-center justify-between px-1">
                    <span className={`text-[11px] ${isToday ? 'text-yellow-300 font-extrabold' : ''}`}>
                      {dayNum}
                    </span>
                    {isToday && (
                      <span className="text-[9px] bg-yellow-400 text-blue-950 font-black px-1 rounded">
                        TODAY
                      </span>
                    )}
                  </div>

                  {/* Indicator Dots for Events */}
                  {hasEvents && (
                    <div className="flex space-x-1 mb-1">
                      {dayEvents.map((ev, idx) => (
                        <span 
                          key={idx} 
                          className={`w-2 h-2 rounded-full ${
                            isToday ? 'bg-yellow-300' : 'bg-emerald-500'
                          }`} 
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Schedule Panel for Selected Date */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
              <div>
                <h3 className="text-sm font-extrabold text-gray-900">
                  Classes on {monthName} {selectedDate}, {year}
                </h3>
                <p className="text-[11px] text-gray-500 font-medium">
                  {selectedDateEvents.length > 0 
                    ? `${selectedDateEvents.length} class(es) scheduled` 
                    : 'No classes scheduled for this date'}
                </p>
              </div>
              {selectedDate === 17 && isCurrentMonth && (
                <span className="px-2 py-1 bg-green-100 text-green-800 font-extrabold text-[10px] rounded-md flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3 text-green-600" />
                  <span>Today</span>
                </span>
              )}
            </div>

            {/* List of Classes */}
            <div className="space-y-3">
              {selectedDateEvents.map((item) => (
                <div 
                  key={item.id} 
                  className="p-4 rounded-xl border border-blue-100 bg-blue-50/40 hover:bg-blue-50 transition-all space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 bg-[#003399] text-white text-[10px] font-extrabold rounded">
                      {item.code}
                    </span>
                    <div className="flex items-center space-x-1 text-[11px] font-bold text-gray-600">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      <span>{item.time}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-extrabold text-gray-900">{item.title}</h4>
                    <p className="text-[11px] font-medium text-gray-600 mt-0.5">Topic: {item.topic}</p>
                  </div>

                  <div className="flex items-center space-x-1 text-[11px] text-gray-500 font-semibold pt-1 border-t border-blue-100">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    <span>{item.venue}</span>
                  </div>
                </div>
              ))}

              {selectedDateEvents.length === 0 && (
                <div className="py-12 text-center text-gray-400 space-y-2">
                  <CalendarIcon className="w-8 h-8 mx-auto text-gray-300" />
                  <p className="text-xs font-semibold">No classes scheduled for {monthName} {selectedDate}.</p>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="text-xs font-bold text-[#003399] hover:underline"
                  >
                    + Add a lecture class schedule
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Quick Schedule Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="w-full py-2.5 bg-[#003399] hover:bg-[#002673] text-white font-bold rounded-xl text-xs transition-all shadow-md mt-4"
          >
            + Add Schedule for {monthName} {selectedDate}
          </button>
        </div>

      </div>

      {/* Add Schedule Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-base font-extrabold text-gray-900 border-b pb-2">
              Schedule Class for {monthName} {selectedDate}, {year}
            </h3>

            <form onSubmit={handleAddEvent} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Course Code</label>
                <select
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="SWD311">SWD311 - Software Engineering</option>
                  <option value="CSC401">CSC401 - Database Systems</option>
                  <option value="NCC314">NCC314 - Network & Communication</option>
                  <option value="MGT102">MGT102 - Mobile App Development</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Lecture Title / Topic</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Software Testing & QA"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Time Slot</label>
                <input
                  type="text"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  placeholder="e.g. 09:00 AM - 11:00 AM"
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Venue / Room</label>
                <input
                  type="text"
                  value={newVenue}
                  onChange={(e) => setNewVenue(e.target.value)}
                  placeholder="e.g. Software Lab 3"
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#003399] text-white text-xs font-bold rounded-lg hover:bg-[#002673]"
                >
                  Save Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
