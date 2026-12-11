import React from 'react';
import { Bell, AlertTriangle, CheckCircle2, Info, Clock, Trash2, CheckSquare } from 'lucide-react';

export default function Notifications() {
  const notificationsList = [
    {
      id: 1,
      type: 'alert',
      title: 'High Risk Alert: 3 Students Flagged',
      message: 'The AI model has newly identified 3 students as High Risk due to dropping attendance records.',
      time: '10 mins ago',
      isRead: false
    },
    {
      id: 2,
      type: 'success',
      title: 'Intervention Completed',
      message: 'Mentoring session for "Sneha (IT)" was marked as completed successfully by the respective department head.',
      time: '2 hours ago',
      isRead: false
    },
    {
      id: 3,
      type: 'info',
      title: 'System Update: New Model Deployed',
      message: 'The XGBoost prediction model was re-trained with the latest semester data. Accuracy improved by 2.4%.',
      time: 'Yesterday, 10:00 AM',
      isRead: true
    },
    {
      id: 4,
      type: 'warning',
      title: 'Pending Interventions Overdue',
      message: 'There are 2 pending Parent-Teacher meetings that have crossed their due dates. Please review the Interventions tab.',
      time: 'Yesterday, 04:30 PM',
      isRead: true
    },
    {
      id: 5,
      type: 'info',
      title: 'Data Import Successful',
      message: 'Successfully imported 142 new student records via CSV upload.',
      time: 'Oct 05, 2026',
      isRead: true
    }
  ];

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            Notifications 
            <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full font-medium">2 New</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">Stay updated with AI alerts, system logs, and task reminders.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 shadow-sm hover:bg-gray-50">
            <CheckSquare className="w-4 h-4" /> Mark all as read
          </button>
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-red-600 shadow-sm hover:bg-red-50">
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-100">
          {notificationsList.map((notification) => (
            <div 
              key={notification.id} 
              className={`p-5 flex gap-4 transition-colors hover:bg-gray-50 ${notification.isRead ? 'opacity-70' : 'bg-blue-50/20'}`}
            >
              <div className="flex-shrink-0 mt-1">
                {notification.type === 'alert' && <div className="p-2 bg-red-100 text-red-600 rounded-full"><AlertTriangle className="w-5 h-5" /></div>}
                {notification.type === 'success' && <div className="p-2 bg-green-100 text-green-600 rounded-full"><CheckCircle2 className="w-5 h-5" /></div>}
                {notification.type === 'info' && <div className="p-2 bg-blue-100 text-blue-600 rounded-full"><Info className="w-5 h-5" /></div>}
                {notification.type === 'warning' && <div className="p-2 bg-orange-100 text-orange-600 rounded-full"><Clock className="w-5 h-5" /></div>}
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className={`text-base font-bold ${!notification.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                    {notification.title}
                  </h3>
                  <span className="text-xs font-medium text-gray-400 whitespace-nowrap ml-4">
                    {notification.time}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-1.5 leading-relaxed max-w-3xl">
                  {notification.message}
                </p>
                {!notification.isRead && (
                  <div className="mt-3">
                    <button className="text-xs font-bold text-blue-600 hover:text-blue-700">Mark as read</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
