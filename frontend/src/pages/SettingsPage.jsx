import React, { useState } from 'react';
import { User, Mail, Shield, Building2, Save, CheckCircle } from 'lucide-react';
import Logo from '../components/Logo';

export default function SettingsPage({ lecturer }) {
  const [name, setName] = useState(lecturer?.name || 'MR IB');
  const [email, setEmail] = useState(lecturer?.email || 'mrib@fedpolyoko.edu.ng');
  const [title, setTitle] = useState(lecturer?.title || 'Senior Lecturer');
  const [department, setDepartment] = useState(lecturer?.department || 'Software Department');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Logo size="md" />
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">Account Settings & Department Profile</h2>
            <p className="text-xs text-gray-500 font-medium">Manage your faculty profile and assigned department</p>
          </div>
        </div>
      </div>

      {saved && (
        <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-800 rounded-xl text-xs font-bold flex items-center space-x-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>Lecturer profile and department allocation updated successfully!</span>
        </div>
      )}

      {/* Form */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-5">
        <h3 className="text-sm font-extrabold text-[#071933] border-b border-gray-100 pb-3">
          Faculty Profile Details
        </h3>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Full Name & Title</label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399]"
                />
                <User className="w-4 h-4 text-gray-400 absolute right-3.5 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Institutional Email</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399]"
                />
                <Mail className="w-4 h-4 text-gray-400 absolute right-3.5 top-3" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Academic Rank / Title</label>
              <div className="relative">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399]"
                />
                <Shield className="w-4 h-4 text-gray-400 absolute right-3.5 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Assigned Primary Department</label>
              <div className="relative">
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399] font-bold bg-blue-50/40 text-[#003399]"
                >
                  <option value="Software Department">Software Department</option>
                  <option value="Networking Department">Networking Department</option>
                </select>
                <Building2 className="w-4 h-4 text-gray-400 absolute right-3.5 top-3" />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#003399] hover:bg-[#002673] text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>

    </div>
  );
}
