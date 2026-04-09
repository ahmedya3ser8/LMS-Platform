import { Link, NavLink, useLocation } from 'react-router-dom';

import logo from '@/assets/logo.svg';

import { guestRoutes, teacherRoutes } from '../constants/sidebar-routes';

const Sidebar = () => {
  const location = useLocation();

  const isTeacherPage = location.pathname.startsWith('/teacher');
  const routes = isTeacherPage ? teacherRoutes : guestRoutes;

  return (
    <div className="w-56 border-r border-r-slate-300 bg-white shadow-sm overflow-y-auto fixed inset-y-0 z-50 hidden md:flex md:flex-col">

      <Link to='/' className="logo flex items-center gap-2 p-6">
        <div className="size-8">
          <img src={logo} className='w-full h-full object-cover' alt="logo" />
        </div>
        <h3 className="text-slate-500 text-lg tracking-widest"> LMS </h3>
      </Link>

      <ul>
        {routes.map((item) => (
          <li key={item.id}>
            <NavLink to={item.path} className="flex gap-2 text-slate-500 font-medium text-sm transition-all duration-300 hover:text-slate-600 py-4 pl-6">
              <item.Icon size={22} />
              {item.text}
            </NavLink>
          </li>
        ))}
      </ul>

    </div>
  )
}

export default Sidebar;
