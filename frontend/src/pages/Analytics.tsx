import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, ScatterChart, Scatter, ZAxis } from 'recharts';
import { TrendingUp, Users, Activity, GraduationCap, Download, Filter } from 'lucide-react';

export default function Analytics() {
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('students');
    if (saved) {
      setStudents(JSON.parse(saved));
    }
  }, []);

  // Process data for Department Performance (Average Score by Dept)
  const deptData = students.reduce((acc, student) => {
    const existing = acc.find((d: any) => d.name === student.dept);
    if (existing) {
      existing.totalScore += parseInt(student.score);
      existing.count += 1;
      existing.avgScore = Math.round(existing.totalScore / existing.count);
    } else {
      acc.push({ name: student.dept, totalScore: parseInt(student.score), count: 1, avgScore: parseInt(student.score) });
    }
    return acc;
  }, []);

  // Process data for Attendance vs Score Correlation
  const correlationData = students.map(s => ({
    name: s.name,
    attendance: parseInt(s.attendance),
    score: parseInt(s.score),
    risk: s.risk
  }));

  // Process data for Risk Trend (Mocked historical data)
  const trendData = [
    { month: 'Jan', low: 40, medium: 24, high: 12 },
    { month: 'Feb', low: 45, medium: 22, high: 14 },
    { month: 'Mar', low: 55, medium: 18, high: 10 },
    { month: 'Apr', low: students.filter(s => s.risk === 'Low').length, medium: students.filter(s => s.risk === 'Medium').length, high: students.filter(s => s.risk === 'High').length },
  ];

  const overallAvgScore = students.length > 0 ? Math.round(students.reduce((acc, s) => acc + parseInt(s.score), 0) / students.length) : 0;
  const overallAvgAttendance = students.length > 0 ? Math.round(students.reduce((acc, s) => acc + parseInt(s.attendance), 0) / students.length) : 0;

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Advanced Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Deep dive into institutional performance metrics and trends.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 shadow-sm hover:bg-gray-50">
            <Filter className="w-4 h-4" /> Date Range
          </button>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-colors">
            <Download className="w-4 h-4" /> Export Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Users className="w-5 h-5" /></div>
            <span className="text-sm font-medium text-gray-600">Total Analyzed</span>
          </div>
          <div className="text-3xl font-bold text-gray-800">{students.length}</div>
          <div className="text-xs text-green-500 font-medium mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +12% from last month
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-purple-50 p-2 rounded-lg text-purple-600"><GraduationCap className="w-5 h-5" /></div>
            <span className="text-sm font-medium text-gray-600">Avg. Predicted Score</span>
          </div>
          <div className="text-3xl font-bold text-gray-800">{overallAvgScore}%</div>
          <div className="text-xs text-green-500 font-medium mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +3.4% from last month
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-orange-50 p-2 rounded-lg text-orange-600"><Activity className="w-5 h-5" /></div>
            <span className="text-sm font-medium text-gray-600">Avg. Attendance</span>
          </div>
          <div className="text-3xl font-bold text-gray-800">{overallAvgAttendance}%</div>
          <div className="text-xs text-red-500 font-medium mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3 rotate-180" /> -1.2% from last month
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-purple-700 p-5 rounded-2xl border border-blue-500 shadow-sm text-white relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-20">
            <TrendingUp className="w-24 h-24" />
          </div>
          <div className="relative z-10">
            <div className="text-sm font-medium text-blue-100 mb-3">Overall Institutional Health</div>
            <div className="text-3xl font-bold">Good</div>
            <div className="text-xs text-blue-200 mt-2 leading-relaxed">
              Based on AI predictions, the majority of students are on track.
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        
        {/* Department Performance */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6">Average Score by Department</h3>
          <div className="h-[300px] w-full">
            {deptData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f9fafb'}}
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Bar dataKey="avgScore" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">No data available</div>
            )}
          </div>
        </div>

        {/* Risk Trend Over Time */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6">Risk Progression Trend (YTD)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="low" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.2} name="Low Risk" />
                <Area type="monotone" dataKey="medium" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.2} name="Medium Risk" />
                <Area type="monotone" dataKey="high" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.2} name="High Risk" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance vs Score Correlation */}
        <div className="col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-2">Attendance vs. Predicted Score Correlation</h3>
          <p className="text-xs text-gray-500 mb-6">Scatter plot visualizing the impact of attendance on final academic performance.</p>
          <div className="h-[350px] w-full">
            {correlationData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis type="number" dataKey="attendance" name="Attendance" unit="%" domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} label={{ value: 'Attendance (%)', position: 'insideBottom', offset: -10, fill: '#6b7280', fontSize: 12 }} />
                  <YAxis type="number" dataKey="score" name="Predicted Score" unit="%" domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} label={{ value: 'Predicted Score (%)', angle: -90, position: 'insideLeft', fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{strokeDasharray: '3 3'}}
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Scatter name="Students" data={correlationData}>
                    {correlationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={
                        entry.risk === 'High' ? '#ef4444' : 
                        entry.risk === 'Medium' ? '#f59e0b' : '#10b981'
                      } />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">No data available</div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
