import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#F4F7FE] font-sans flex">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <Topbar />
        <main className="flex-1 p-8 pt-0 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
