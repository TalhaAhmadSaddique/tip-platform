import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen bg-[#060b18]">
      <Sidebar />
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}
