# Federal Polytechnic Oko - Attendance & Academic Marks Management System

![Federal Polytechnic Oko Banner](frontend/public/logo.png)

A comprehensive, executive web application designed and developed for **Federal Polytechnic Oko** (School of Information Technology) for class attendance checking, mark recording (CA tests, quizzes, final exams), multi-course workload management, and system administration.

---

## 🌟 Key Features

### 👨‍🏫 Lecturer Portal
- **Welcome Landing Page**: Centered Federal Poly Oko crest emblem, quick actions (`Lecturer Sign In` & `Register Account`), and system features summary.
- **Interactive Live Dashboard**: Real-time student roster view with `Present`, `Absent`, turnout percentage calculation, session locking, and CSV export.
- **Academic Levels & Workload Filtering**: Filter rosters and courses cleanly by standard academic levels (`ND1`, `ND2`, `HND1`, `HND2`) and department allocations (`Software Department`, `Networking Department`).
- **Student Gradebook & Mark Recording**: Record CA 1 test marks (15), CA 2 quizzes (15), attendance scores (10), and final exam marks (60) with auto-calculated total grades (`A`, `AB`, `B`, `BC`, `C`, `CD`, `D`, `F`) and `PASS`/`FAIL` status.
- **Course & Student Enrollment**: Dynamic `+ Add New Course` and `+ Add Student` modal controls.
- **Live Local Clock**: Real-time digital clock synced with local timezone (`WAT`).

### 🛡️ Admin & HOD Portal (`/admin`)
- **System Overview**: High-level polytechnic metrics across all departments, courses, and registered lecturers.
- **Lecturer Management**: Assign teaching workloads and allocate courses to departmental lecturers.
- **Academic Calendar & Reports**: Export polytechnic reports and manage academic calendars.

---

## 🎨 Technology Stack & Design System

- **Frontend**: React (Vite), Tailwind CSS, Lucide React Icons, Axios
- **Backend**: Node.js, Express.js REST API
- **Design Theme**: Executive Royal Navy (`#071933`), Polytechnic Gold (`#F59E0B`), and Soft Blue-Gray Canvas (`#F3F6FA`) matching the official Federal Poly Oko identity.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v16.0 or higher)
- npm or yarn

### 1. Installation
Clone the repository:
```bash
git clone https://github.com/samsonchibuikem54-max/Attendance.git
cd Attendance
```

### 2. Backend Setup
```bash
cd backend
npm install
node server.js
```
*Backend server runs on `http://localhost:5001`*

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
*Frontend dev server runs on `http://localhost:3000`*

---

## 👨‍💻 Developer & Credits

- **Developer & Designer**: **samzzy.dev** (Samson Chibuikem)
- **Institution**: Federal Polytechnic Oko, Anambra State, Nigeria
- **Copyright**: © 2026 Federal Polytechnic Oko. All Rights Reserved.
