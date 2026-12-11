import React, { useState, useEffect } from 'react';
import { Search, Filter, MoreVertical, Download, UserPlus, Eye, Edit, Trash2, X } from 'lucide-react';

export default function Students() {
  const [students, setStudents] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  
  // Modal State
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: '',
    dept: 'CSE',
    attendance: '',
    score: '',
    risk: 'Low'
  });

  useEffect(() => {
    const saved = localStorage.getItem('students');
    if (saved) {
      setStudents(JSON.parse(saved));
    }
    
    // Close menu when clicking outside
    const handleClickOutside = () => setOpenMenuId(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleDelete = (id: number) => {
    const updatedStudents = students.filter(s => s.id !== id);
    setStudents(updatedStudents);
    localStorage.setItem('students', JSON.stringify(updatedStudents));
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedStudents = [...students, { 
      ...newStudent, 
      id: Date.now(),
      attendance: `${newStudent.attendance}%`,
      score: parseInt(newStudent.score)
    }];
    setStudents(updatedStudents);
    localStorage.setItem('students', JSON.stringify(updatedStudents));
    setShowAddStudentModal(false);
    setNewStudent({ name: '', dept: 'CSE', attendance: '', score: '', risk: 'Low' });
  };

  const handleExport = () => {
    if (students.length === 0) return alert('No students to export!');
    
    // Create CSV content
    const headers = 'Name,Department,Attendance,Predicted Score,Risk Level\n';
    const rows = students.map(s => `${s.name},${s.dept},${s.attendance},${s.score},${s.risk}`).join('\n');
    const csvContent = headers + rows;
    
    // Trigger download
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'students_database.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const filteredStudents = students.filter(student => 
    student.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    student.dept?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-in fade-in duration-500 space-y-6 relative">
      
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

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Students Database</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and view all student records across departments.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleExport} className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 shadow-sm hover:bg-gray-50">
            <Download className="w-4 h-4" /> Export
          </button>
          <button onClick={() => setShowAddStudentModal(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-colors">
            <UserPlus className="w-4 h-4" /> Add Student
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 shadow-sm text-gray-600"
            />
          </div>
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 shadow-sm hover:bg-gray-50">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          {filteredStudents.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs text-gray-500 uppercase tracking-wider border-b border-gray-100 bg-white">
                  <th className="py-4 px-6 font-semibold">Student Name</th>
                  <th className="py-4 px-6 font-semibold">Department</th>
                  <th className="py-4 px-6 font-semibold">Attendance</th>
                  <th className="py-4 px-6 font-semibold">Predicted Score</th>
                  <th className="py-4 px-6 font-semibold">Risk Level</th>
                  <th className="py-4 px-6 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {filteredStudents.map((s) => (
                  <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50/80 transition-colors">
                    <td className="py-4 px-6 font-medium text-gray-800">{s.name}</td>
                    <td className="py-4 px-6 text-gray-600 font-medium">
                      <span className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md text-xs">{s.dept}</span>
                    </td>
                    <td className="py-4 px-6 text-gray-600 font-medium">{s.attendance}</td>
                    <td className="py-4 px-6 text-gray-800 font-semibold">{s.score}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        s.risk === 'High' ? 'bg-red-100 text-red-600 border border-red-200/50' : 
                        s.risk === 'Medium' ? 'bg-orange-100 text-orange-600 border border-orange-200/50' : 
                        'bg-green-100 text-green-600 border border-green-200/50'
                      }`}>
                        {s.risk}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right relative">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId(openMenuId === s.id ? null : s.id);
                        }}
                        className="p-1.5 text-gray-400 hover:text-gray-800 hover:bg-gray-200 rounded-lg transition-colors focus:outline-none"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {openMenuId === s.id && (
                        <div className="absolute right-8 top-10 w-40 bg-white border border-gray-100 rounded-xl shadow-lg shadow-gray-200/50 py-1.5 z-10 animate-in zoom-in-95 duration-200">
                          <button onClick={() => alert('View Details modal coming soon!')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2 transition-colors">
                            <Eye className="w-4 h-4" /> View Details
                          </button>
                          <button onClick={() => alert('Edit Student modal coming soon!')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2 transition-colors">
                            <Edit className="w-4 h-4" /> Edit Student
                          </button>
                          <div className="h-px bg-gray-100 my-1 mx-2"></div>
                          <button onClick={() => handleDelete(s.id)} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors">
                            <Trash2 className="w-4 h-4" /> Delete Student
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="flex flex-col items-center justify-center h-[400px] text-gray-500">
              <Search className="w-12 h-12 text-gray-300 mb-4" />
              <p className="text-lg font-medium text-gray-600">No students found</p>
              <p className="text-sm mt-1 text-gray-400">Try adjusting your search or add a new student.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
