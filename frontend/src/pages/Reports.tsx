import React from 'react';
import { FileText, Download, Filter, Calendar, FileSpreadsheet, FilePieChart, FileCode, CheckCircle2, Clock } from 'lucide-react';

export default function Reports() {
  const reportsList = [
    {
      id: 1,
      title: 'Monthly Institutional Performance',
      description: 'Comprehensive overview of overall academic performance and department-wise metrics for the current month.',
      date: 'Oct 01, 2026',
      type: 'PDF',
      status: 'Ready'
    },
    {
      id: 2,
      title: 'High-Risk Students Watchlist',
      description: 'Detailed roster of students flagged by the AI model requiring immediate interventions.',
      date: 'Oct 08, 2026',
      type: 'CSV',
      status: 'Ready'
    },
    {
      id: 3,
      title: 'Intervention Success Analytics',
      description: 'Analysis of completed mentoring and remedial classes vs student improvement rates.',
      date: 'Sep 30, 2026',
      type: 'PDF',
      status: 'Ready'
    },
    {
      id: 4,
      title: 'Department Attendance Audit',
      description: 'Raw data export of daily attendance mapping across all departments.',
      date: 'Oct 05, 2026',
      type: 'Excel',
      status: 'Generating'
    }
  ];

  const handleDownload = (title: string, status: string) => {
    if (status !== 'Ready') return alert('This report is still generating. Please wait.');
    alert(`Downloading ${title}... (Mock Download)`);
  };

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Generated Reports</h1>
          <p className="text-sm text-gray-500 mt-1">Download and share automated AI insights and institutional records.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 shadow-sm hover:bg-gray-50">
            <Calendar className="w-4 h-4" /> This Month
          </button>
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 shadow-sm hover:bg-gray-50">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {reportsList.map((report) => (
          <div key={report.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${
                report.type === 'PDF' ? 'bg-red-50 text-red-600' :
                report.type === 'CSV' ? 'bg-green-50 text-green-600' :
                'bg-blue-50 text-blue-600'
              }`}>
                {report.type === 'PDF' ? <FilePieChart className="w-6 h-6" /> :
                 report.type === 'CSV' ? <FileCode className="w-6 h-6" /> :
                 <FileSpreadsheet className="w-6 h-6" />}
              </div>
              
              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                report.status === 'Ready' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
              }`}>
                {report.status === 'Ready' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                {report.status}
              </div>
            </div>
            
            <h3 className="text-lg font-bold text-gray-800">{report.title}</h3>
            <p className="text-sm text-gray-500 mt-2 mb-6 flex-1 leading-relaxed">
              {report.description}
            </p>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
              <div className="text-xs font-medium text-gray-400">
                Generated: {report.date} • {report.type}
              </div>
              <button 
                onClick={() => handleDownload(report.title, report.status)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  report.status === 'Ready' 
                  ? 'bg-gray-50 text-gray-700 hover:bg-blue-50 hover:text-blue-600' 
                  : 'bg-gray-50 text-gray-400 cursor-not-allowed opacity-50'
                }`}
              >
                <Download className="w-4 h-4" /> Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
