import { Search, Bell, ChevronDown } from 'lucide-react';

export default function Topbar() {
  const userName = localStorage.getItem('userName') || 'Dr. Ramesh Kumar';
  const userPhoto = localStorage.getItem('userPhoto') || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80';

  return (
    <header className="h-20 bg-transparent flex items-center justify-between px-8">
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search students, departments, or anything..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 shadow-sm text-gray-600 placeholder-gray-400"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-500 hover:bg-white rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-gray-50"></span>
        </button>

        <div className="flex items-center gap-3 cursor-pointer hover:bg-white p-1.5 pr-3 rounded-full transition-colors">
          <img
            src={userPhoto}
            alt="Profile"
            className="w-9 h-9 rounded-full object-cover"
          />
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-gray-700">{userName}</span>
            <span className="text-xs text-gray-500">Faculty</span>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 ml-1" />
        </div>
      </div>
    </header>
  );
}
