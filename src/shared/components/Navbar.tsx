import { Link, useLocation } from "react-router-dom";

import { BiSearch } from "react-icons/bi";
import { MdLogout } from "react-icons/md";

const Navbar = () => {
  const location = useLocation();
  
  const isSearchPage = location.pathname === '/search';
  const isTeacherPage = location.pathname.startsWith('/teacher');

  return (
    <div className={`flex items-center bg-white border-b border-b-slate-300 p-4 ${isSearchPage ? 'justify-between' : 'justify-end'}`}>
      {isSearchPage && (
        <div className="search-input relative">
          <BiSearch className="w-4 h-4 text-slate-600 absolute top-3 left-3" />
          <input type="search" className="w-full md:w-xs bg-slate-100 rounded-full pl-9 p-2 outline-none" placeholder="Search for a course" />
        </div>
      )}
      <div className="user-info flex items-center gap-4">
        {isTeacherPage ? (
          <Link to='/' className="text-slate-700 font-bold flex items-center gap-1">
            <MdLogout size={20} />
            Exit
          </Link>
        ) : (
          <Link to='/teacher/courses' className="text-slate-700 font-bold">
            Teacher Mode
          </Link>
        )}
        <div className="size-10 bg-purple-500 text-white rounded-full flex justify-center items-center text-lg cursor-pointer"> A </div>
      </div>
    </div>
  )
}

export default Navbar;
