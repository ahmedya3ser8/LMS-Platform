import { Outlet } from "react-router-dom";

import { Navbar, Sidebar } from '@/shared';

const DashboardLayout = () => {
  return (
    <section className="flex">
      <Sidebar />
      <main className="flex-1 md:pl-56 overflow-x-auto">
        <Navbar />
        <Outlet />
      </main>
    </section>
  )
}

export default DashboardLayout;
