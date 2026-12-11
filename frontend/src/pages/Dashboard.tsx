import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, AlertTriangle, Activity, CheckCircle2, 
  Calendar, ChevronDown, Brain, ArrowRight,
  Plus, Upload, Play, MessageSquare, ArrowUp,
  Clock, Check, GraduationCap, X
} from 'lucide-react';
import { 
  PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';

export default function Dashboard() {
  const userName = localStorage.getItem('userName') || 'Dr. Ramesh Kumar';
  
  // State for students
  const [students, setStudents] = useState<any[]>(() => {
    const saved = localStorage.getItem('students');
    return saved ? JSON.parse(saved) : [];
  });

  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Form State
  const [newStudent, setNewStudent] = useState({
    name: '',
    dept: 'CSE',
    attendance: '',
    score: '',
    risk: 'Low'
  });

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    setStudents([...students, { 
      ...newStudent, 
      id: Date.now(),
      attendance: `${newStudent.attendance}%`,
      score: parseInt(newStudent.score)
    }]);
    setShowAddStudentModal(false);
    setNewStudent({ name: '', dept: 'CSE', attendance: '', score: '', risk: 'Low' });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const rows = text.split('\n').map(row => row.trim()).filter(row => row.length > 0);
      
      // Skip header row
      const newStudents = rows.slice(1).map((row, index) => {
        const columns = row.split(',').map(col => col.trim());
        return {
          id: Date.now() + index,
          name: columns[0] || 'Unknown',
          dept: columns[1] || 'CSE',
          attendance: columns[2]?.includes('%') ? columns[2] : `${columns[2] || 0}%`,
          score: parseInt(columns[3] || '0'),
          risk: columns[4] || 'Low'
        };
      });

      setStudents(prev => [...prev, ...newStudents]);
    };
    reader.readAsText(file);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const hasData = students.length > 0;

  // Derived Data for Charts based on actual students
  const highRiskStudents = students.filter(s => s.risk === 'High' || s.risk === 'Medium');
  
  const riskData = [
    { name: 'Low Risk', value: students.filter(s => s.risk === 'Low').length, color: '#10B981' },
    { name: 'Medium Risk', value: students.filter(s => s.risk === 'Medium').length, color: '#F59E0B' },
    { name: 'High Risk', value: students.filter(s => s.risk === 'High').length, color: '#EF4444' },
  ].filter(d => d.value > 0);

  return (
    <div className="flex gap-6 animate-in fade-in duration-500 relative">
      <input 
        type="file" 
        accept=".csv" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
        className="hidden" 
      />

      {/* Add Student Modal */}
      {showAddStudentModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in">
          <div className="bg-white rounded-2xl p-6 w-[400px] shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Add New Student</h2>
              <button onClick={() => setShowAddStudentModal(false)} className="p-1 hover:bg-gray-100 rounded-full">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <form onSubmit={handleAddStudent} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
                <input required type="text" value={newStudent.name} onChange={e => setNewStudent({...newStudent, name: e.target.value})} className="w-full px-3 py-2 border rounded-xl" placeholder="e.g. John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <select value={newStudent.dept} onChange={e => setNewStudent({...newStudent, dept: e.target.value})} className="w-full px-3 py-2 border rounded-xl">
                  <option>CSE</option>
                  <option>ECE</option>
                  <option>IT</option>
                  <option>ME</option>
                  <option>EEE</option>
                  <option>CIVIL</option>
                  <option>AIDS</option>
                  <option>CSBS</option>
                  <option>AIML</option>
                  <option>VLSI</option>
                  <option>BME</option>
                </select>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Attendance %</label>
                  <input required type="number" min="0" max="100" value={newStudent.attendance} onChange={e => setNewStudent({...newStudent, attendance: e.target.value})} className="w-full px-3 py-2 border rounded-xl" placeholder="85" />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Predicted Score</label>
                  <input required type="number" min="0" max="100" value={newStudent.score} onChange={e => setNewStudent({...newStudent, score: e.target.value})} className="w-full px-3 py-2 border rounded-xl" placeholder="70" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Risk Level</label>
                <select value={newStudent.risk} onChange={e => setNewStudent({...newStudent, risk: e.target.value})} className="w-full px-3 py-2 border rounded-xl">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-medium mt-6 hover:bg-blue-700 transition-colors">
                Save Student
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Left/Main Column */}
      <div className="flex-1 space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-end mt-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              Good Morning, {userName} 👋
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Here's a quick overview of your students and their academic performance.
            </p>
          </div>
          <div className="flex gap-3 relative">
            <div className="relative group cursor-pointer flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 shadow-sm hover:bg-gray-50 focus-within:ring-2 focus-within:ring-blue-500">
              <Calendar className="w-4 h-4 text-gray-400" />
              <input 
                type="date" 
                defaultValue={new Date().toISOString().split('T')[0]}
                className="bg-transparent border-none outline-none text-gray-600 cursor-pointer font-medium p-0"
              />
            </div>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 p-2.5 rounded-xl text-blue-600">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-gray-500">Total Students</span>
            </div>
            <div className="flex items-end justify-between mt-4">
              <span className="text-3xl font-bold text-gray-800">{students.length}</span>
            </div>
          </div>

          <div className="bg-red-50/50 p-5 rounded-2xl border border-red-100 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-red-100 p-2.5 rounded-xl text-red-600">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-gray-700">High Risk Students</span>
            </div>
            <div className="flex items-end justify-between mt-4">
              <span className="text-3xl font-bold text-red-600">
                {students.filter(s => s.risk === 'High').length}
              </span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between opacity-50">
            <div className="flex items-center gap-3">
              <div className="bg-orange-50 p-2.5 rounded-xl text-orange-500">
                <Activity className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-gray-500">Active Interventions</span>
            </div>
            <div className="flex items-end justify-between mt-4">
              <span className="text-3xl font-bold text-gray-800">0</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between opacity-50">
            <div className="flex items-center gap-3">
              <div className="bg-green-50 p-2.5 rounded-xl text-green-600">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-gray-500">Improvement Rate</span>
            </div>
            <div className="flex items-end justify-between mt-4">
              <span className="text-3xl font-bold text-gray-800">0%</span>
            </div>
          </div>
        </div>

        {!hasData ? (
          <div className="bg-white border border-gray-200 border-dashed rounded-3xl h-96 flex flex-col items-center justify-center">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 mb-4">
              <Users className="w-10 h-10" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">No students added yet</h2>
            <p className="text-gray-500 text-sm max-w-sm text-center mb-6">
              Start by adding your first student to see insights, predictions, and analytics on this dashboard.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowAddStudentModal(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" /> Add First Student
              </button>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="bg-purple-600 text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 shadow-lg shadow-purple-500/25 hover:bg-purple-700 transition-colors"
              >
                <Upload className="w-5 h-5" /> Import CSV
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Charts Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-700">Risk Level Distribution</h3>
                </div>
                <div className="flex items-center">
                  <div className="w-1/2 h-48 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={riskData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={2} dataKey="value" stroke="none">
                          {riskData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                        </Pie>
                        <RechartsTooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-xl font-bold text-gray-800">{students.length}</span>
                      <span className="text-[10px] text-gray-400">Total</span>
                    </div>
                  </div>
                  <div className="w-1/2 space-y-3">
                    {riskData.map((item) => (
                      <div key={item.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                          <span className="text-xs font-medium text-gray-600">{item.name}</span>
                        </div>
                        <div className="text-xs">
                          <span className="font-bold text-gray-800">{item.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-700">At-Risk Students Watchlist</h3>
                </div>
                {highRiskStudents.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="text-[10px] text-gray-400 uppercase tracking-wider border-b border-gray-100">
                          <th className="pb-2 font-medium">Name</th>
                          <th className="pb-2 font-medium">Risk</th>
                          <th className="pb-2 font-medium">Attendance</th>
                          <th className="pb-2 font-medium">Predicted Score</th>
                        </tr>
                      </thead>
                      <tbody className="text-xs">
                        {highRiskStudents.map((s, i) => (
                          <tr key={i} className="border-b border-gray-50 last:border-none">
                            <td className="py-2.5 font-medium text-gray-700">{s.name}</td>
                            <td className="py-2.5">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                s.risk === 'High' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
                              }`}>{s.risk}</span>
                            </td>
                            <td className="py-2.5 text-gray-600">{s.attendance}</td>
                            <td className="py-2.5 text-gray-600">{s.score}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                    <CheckCircle2 className="w-8 h-8 text-green-400 mb-2" />
                    <p className="text-sm">No at-risk students right now.</p>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Right Column / Sidebar Insights */}
      <div className="w-80 space-y-4 pt-4">
        {/* Quick Actions */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => setShowAddStudentModal(true)} className="flex flex-col items-center justify-center p-3 rounded-xl border border-gray-100 bg-gray-50 hover:bg-blue-50 hover:border-blue-100 transition-colors group">
              <div className="bg-white p-2 rounded-lg shadow-sm text-blue-600 mb-2 group-hover:scale-110 transition-transform">
                <Plus className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-medium text-gray-600">Add Student</span>
            </button>
            <button onClick={() => fileInputRef.current?.click()} className="flex flex-col items-center justify-center p-3 rounded-xl border border-gray-100 bg-gray-50 hover:bg-purple-50 hover:border-purple-100 transition-colors group">
              <div className="bg-white p-2 rounded-lg shadow-sm text-purple-600 mb-2 group-hover:scale-110 transition-transform">
                <Upload className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-medium text-gray-600">Import CSV</span>
            </button>
          </div>
        </div>

        {/* AI Insights Block */}
        <div className="bg-blue-50/40 p-5 rounded-2xl border border-blue-100">
          <div className="flex gap-3 mb-6">
            <div className="bg-blue-100 p-2.5 rounded-xl text-blue-600 h-fit">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">AI Insights</h3>
              <p className="text-xs text-gray-500 mt-0.5">Key insights from your data</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {hasData ? (
              <div className="flex gap-3 items-start">
                <div className="mt-0.5 bg-blue-100 text-blue-500 rounded-full p-1 border border-blue-200">
                  <Activity className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Data analysis active</p>
                  <p className="text-[10px] text-gray-500">Monitoring {students.length} students</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">Add students to see AI insights.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
