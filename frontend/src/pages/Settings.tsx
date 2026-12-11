import React, { useState, useEffect } from 'react';
import { User, Bell, Shield, Sliders, Database, Save, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Settings() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({
    name: 'Dr. Ramesh Kumar',
    email: 'ramesh.kumar@college.edu',
    role: 'HOD - Computer Science',
    photo: ''
  });

  const [aiSettings, setAiSettings] = useState({
    threshold: 60,
    autoInterventions: true,
    weeklyReports: true
  });

  useEffect(() => {
    const savedName = localStorage.getItem('userName');
    const savedPhoto = localStorage.getItem('userPhoto');
    
    if (savedName) {
      setProfile(prev => ({ ...prev, name: savedName, photo: savedPhoto || prev.photo }));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('userName', profile.name);
    if (profile.photo) localStorage.setItem('userPhoto', profile.photo);
    alert('Settings saved successfully!');
    window.location.reload(); // Reload to update topbar
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="animate-in fade-in duration-500 space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">System Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your profile, AI configurations, and system preferences.</p>
      </div>

      <div className="flex gap-8">
        
        {/* Sidebar Nav */}
        <div className="w-64 shrink-0 space-y-1">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'profile' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <User className="w-4 h-4" /> Profile & Account
          </button>
          <button 
            onClick={() => setActiveTab('ai')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'ai' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Sliders className="w-4 h-4" /> AI Model Config
          </button>
          <button 
            onClick={() => setActiveTab('notifications')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'notifications' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Bell className="w-4 h-4" /> Notifications
          </button>
          <button 
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'security' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Shield className="w-4 h-4" /> Security
          </button>
          <button 
            onClick={() => setActiveTab('data')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'data' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Database className="w-4 h-4" /> Data Management
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm min-h-[500px]">
          
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-xl font-bold text-gray-800 border-b border-gray-100 pb-4">Profile Information</h2>
              
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-gray-100 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center">
                  {profile.photo ? (
                    <img src={profile.photo} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-10 h-10 text-gray-400" />
                  )}
                </div>
                <div>
                  <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
                    Change Photo
                  </button>
                  <p className="text-xs text-gray-500 mt-2">JPG, GIF or PNG. Max size of 800K</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input type="email" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role / Designation</label>
                  <input type="text" value={profile.role} onChange={e => setProfile({...profile, role: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-xl font-bold text-gray-800 border-b border-gray-100 pb-4">AI Model Configurations</h2>
              
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-gray-700">High Risk Threshold (Attendance %)</label>
                    <span className="text-sm font-bold text-blue-600">{aiSettings.threshold}%</span>
                  </div>
                  <input 
                    type="range" min="40" max="85" 
                    value={aiSettings.threshold} 
                    onChange={e => setAiSettings({...aiSettings, threshold: parseInt(e.target.value)})}
                    className="w-full accent-blue-600" 
                  />
                  <p className="text-xs text-gray-500 mt-2">Students with attendance below this percentage will be automatically flagged by the AI.</p>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm">Automated Intervention Suggestions</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Let AI automatically suggest mentoring schedules for at-risk students.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={aiSettings.autoInterventions} onChange={() => setAiSettings({...aiSettings, autoInterventions: !aiSettings.autoInterventions})} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm">AI Weekly Summary Reports</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Receive auto-generated institutional health reports every Monday.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={aiSettings.weeklyReports} onChange={() => setAiSettings({...aiSettings, weeklyReports: !aiSettings.weeklyReports})} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Placeholder for other tabs */}
          {['notifications', 'security', 'data'].includes(activeTab) && (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
              <Sliders className="w-12 h-12 text-gray-300" />
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-600 capitalize">{activeTab} Settings</h3>
                <p className="text-sm mt-1">This section is currently under development.</p>
              </div>
            </div>
          )}

          <div className="mt-12 pt-6 border-t border-gray-100 flex justify-between items-center">
            <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
            <button onClick={handleSave} className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-medium shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-colors">
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
