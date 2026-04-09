import { Outlet } from 'react-router-dom';

import { Navbar, Sidebar } from '@/shared';

const TeacherLayout = () => {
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

export default TeacherLayout;
