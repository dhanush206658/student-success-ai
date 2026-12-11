import React, { useState, useEffect } from 'react';
import { Target, Plus, CheckCircle2, Clock, AlertTriangle, UserCheck, Search, Filter, Calendar, MessagesSquare, Users, ChevronRight, X } from 'lucide-react';

export default function Interventions() {
  const [students, setStudents] = useState<any[]>([]);
  const [interventions, setInterventions] = useState<any[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  
  // New Intervention State
  const [newIntervention, setNewIntervention] = useState({
    studentId: '',
    type: 'Mentoring Session',
    priority: 'High',
    notes: '',
    dueDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    const savedStudents = localStorage.getItem('students');
    if (savedStudents) setStudents(JSON.parse(savedStudents));

    const savedInterventions = localStorage.getItem('interventions');
    if (savedInterventions) {
      setInterventions(JSON.parse(savedInterventions));
    } else {
      // Create some default mock interventions based on high risk students if any
      const parsedStudents = savedStudents ? JSON.parse(savedStudents) : [];
      const highRisk = parsedStudents.filter((s: any) => s.risk === 'High').slice(0, 2);
      
      const mockInterventions = highRisk.map((s: any, i: number) => ({
        id: Date.now() + i,
        studentId: s.id,
        studentName: s.name,
        type: i === 0 ? 'Parent-Teacher Meeting' : 'Remedial Classes',
        status: i === 0 ? 'Pending' : 'In Progress',
        priority: 'High',
        dateAdded: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0] // 3 days from now
      }));
      
      setInterventions(mockInterventions);
      localStorage.setItem('interventions', JSON.stringify(mockInterventions));
    }
  }, []);

  const handleAddIntervention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIntervention.studentId) return alert('Please select a student');

    const student = students.find(s => s.id.toString() === newIntervention.studentId);
    
    const interventionData = {
      id: Date.now(),
      studentId: student.id,
      studentName: student.name,
      type: newIntervention.type,
      status: 'Pending',
      priority: newIntervention.priority,
      dateAdded: new Date().toISOString().split('T')[0],
      dueDate: newIntervention.dueDate
    };

    const updatedInterventions = [interventionData, ...interventions];
    setInterventions(updatedInterventions);
    localStorage.setItem('interventions', JSON.stringify(updatedInterventions));
    
    setShowAddModal(false);
    setNewIntervention({ ...newIntervention, notes: '' });
  };

  const markComplete = (id: number) => {
    const updated = interventions.map(inv => inv.id === id ? { ...inv, status: 'Completed' } : inv);
    setInterventions(updated);
    localStorage.setItem('interventions', JSON.stringify(updated));
  };

  return (
    <div className="animate-in fade-in duration-500 space-y-6 relative">
      
      {/* Create Intervention Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in">
          <div className="bg-white rounded-2xl p-6 w-[450px] shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Create Intervention</h2>
              <button onClick={() => setShowAddModal(false)} className="p-1 hover:bg-gray-100 rounded-full">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <form onSubmit={handleAddIntervention} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Student</label>
                <select required value={newIntervention.studentId} onChange={e => setNewIntervention({...newIntervention, studentId: e.target.value})} className="w-full px-3 py-2 border rounded-xl bg-gray-50">
                  <option value="">-- Choose At-Risk Student --</option>
                  {students.filter(s => s.risk !== 'Low').map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.dept}) - {s.risk} Risk</option>
                  ))}
                  <option disabled>----------</option>
                  {students.filter(s => s.risk === 'Low').map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.dept}) - {s.risk} Risk</option>
                  ))}
                </select>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Intervention Type</label>
                  <select value={newIntervention.type} onChange={e => setNewIntervention({...newIntervention, type: e.target.value})} className="w-full px-3 py-2 border rounded-xl">
                    <option>Mentoring Session</option>
                    <option>Remedial Classes</option>
                    <option>Parent-Teacher Meeting</option>
                    <option>Counseling</option>
                    <option>Peer Tutoring</option>
                  </select>
                </div>
                <div className="w-1/3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select value={newIntervention.priority} onChange={e => setNewIntervention({...newIntervention, priority: e.target.value})} className="w-full px-3 py-2 border rounded-xl">
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                <input required type="date" value={newIntervention.dueDate} onChange={e => setNewIntervention({...newIntervention, dueDate: e.target.value})} className="w-full px-3 py-2 border rounded-xl" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Teacher Notes / Plan</label>
                <textarea rows={3} value={newIntervention.notes} onChange={e => setNewIntervention({...newIntervention, notes: e.target.value})} className="w-full px-3 py-2 border rounded-xl placeholder-gray-400" placeholder="e.g. Focus on improving basic mathematics concepts..."></textarea>
              </div>

              <button type="submit" className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-medium mt-6 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/25">
                Assign Intervention
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Active Interventions</h1>
          <p className="text-sm text-gray-500 mt-1">Track and manage support programs for at-risk students.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 shadow-sm hover:bg-gray-50">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" /> Create Intervention
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="bg-purple-100 text-purple-600 p-3 rounded-xl"><Target className="w-6 h-6" /></div>
          <div>
            <div className="text-2xl font-bold text-gray-800">{interventions.length}</div>
            <div className="text-xs font-medium text-gray-500">Total Interventions</div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-xl"><Clock className="w-6 h-6" /></div>
          <div>
            <div className="text-2xl font-bold text-gray-800">{interventions.filter(i => i.status !== 'Completed').length}</div>
            <div className="text-xs font-medium text-gray-500">Active & Pending</div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="bg-green-100 text-green-600 p-3 rounded-xl"><CheckCircle2 className="w-6 h-6" /></div>
          <div>
            <div className="text-2xl font-bold text-gray-800">{interventions.filter(i => i.status === 'Completed').length}</div>
            <div className="text-xs font-medium text-gray-500">Completed Success</div>
          </div>
        </div>
        <div className="bg-red-50 p-4 rounded-2xl border border-red-100 shadow-sm flex items-center gap-4">
          <div className="bg-red-100 text-red-600 p-3 rounded-xl"><AlertTriangle className="w-6 h-6" /></div>
          <div>
            <div className="text-2xl font-bold text-red-600">{interventions.filter(i => i.priority === 'High' && i.status !== 'Completed').length}</div>
            <div className="text-xs font-medium text-red-700">High Priority Alert</div>
          </div>
        </div>
      </div>

      {/* Intervention List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
        {interventions.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {interventions.map(inv => (
              <div key={inv.id} className="p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className={`p-2.5 rounded-xl mt-1 ${
                    inv.type.includes('Meeting') ? 'bg-orange-100 text-orange-600' :
                    inv.type.includes('Session') ? 'bg-purple-100 text-purple-600' :
                    'bg-blue-100 text-blue-600'
                  }`}>
                    {inv.type.includes('Meeting') ? <Users className="w-5 h-5" /> :
                     inv.type.includes('Session') ? <MessagesSquare className="w-5 h-5" /> :
                     <Target className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-base">{inv.type}</h3>
                    <div className="flex items-center gap-3 mt-1.5 text-sm text-gray-600">
                      <span className="flex items-center gap-1 font-medium text-gray-700"><UserCheck className="w-4 h-4 text-gray-400" /> {inv.studentName}</span>
                      <span className="text-gray-300">•</span>
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-gray-400" /> Due: {inv.dueDate}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      inv.priority === 'High' ? 'bg-red-100 text-red-600' :
                      inv.priority === 'Medium' ? 'bg-orange-100 text-orange-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {inv.priority} Priority
                    </span>
                    <span className={`text-xs font-semibold ${
                      inv.status === 'Completed' ? 'text-green-500' : 
                      inv.status === 'In Progress' ? 'text-blue-500' : 'text-gray-500'
                    }`}>
                      {inv.status}
                    </span>
                  </div>
                  
                  {inv.status !== 'Completed' ? (
                    <button onClick={() => markComplete(inv.id)} className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-green-500 hover:text-green-500 hover:bg-green-50 transition-all" title="Mark as Completed">
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-[300px] text-gray-500">
            <Target className="w-12 h-12 text-gray-300 mb-4" />
            <p className="text-lg font-medium text-gray-600">No active interventions</p>
            <p className="text-sm mt-1 text-gray-400">Create an intervention plan for at-risk students.</p>
            <button onClick={() => setShowAddModal(true)} className="mt-4 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors">
              Create First Intervention
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
