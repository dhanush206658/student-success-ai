import { Home, Users, Brain, Activity, BarChart2, FileText, Bell, Settings, GraduationCap } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { icon: Home, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'Students', path: '/students' },
  { icon: Brain, label: 'Predictions', path: '/predictions' },
  { icon: Activity, label: 'Interventions', path: '/interventions' },
  { icon: BarChart2, label: 'Analytics', path: '/analytics' },
  { icon: FileText, label: 'Reports', path: '/reports' },
  { icon: Bell, label: 'Notifications', path: '/notifications', badge: 3 },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#111827] text-gray-300 h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
          <GraduationCap className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-white font-bold text-lg leading-tight">EduInsight AI</h1>
          <p className="text-[10px] text-gray-400">Smarter Decisions. Brighter Futures.</p>
        </div>
      </div>
      
      <nav className="flex-1 px-4 mt-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white font-medium shadow-md shadow-blue-900/20'
                  : 'hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <div className="flex items-center gap-3">
              <item.icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </div>
            {item.badge && (
              <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 m-4 bg-gray-800/50 rounded-2xl border border-gray-700 relative overflow-hidden">
        <div className="relative z-10">
          <div className="text-green-400 mb-2">🌱</div>
          <h3 className="text-white text-sm font-semibold mb-1">Every student<br/>has the potential.</h3>
          <p className="text-xs text-gray-400">We just need to<br/>find the right support.</p>
        </div>
      </div>
    </aside>
  );
}
