import { Link } from "react-router-dom";

import { GoPlusCircle } from "react-icons/go";
import { LuArrowUpDown } from "react-icons/lu";
import { MdDelete, MdEdit } from "react-icons/md";
import { FaEye } from "react-icons/fa";

const coursesList = [
  {
    id: 1,
    title: 'Cinematic Techniques',
    price: 89.00,
    published: true
  },
  {
    id: 2,
    title: 'Structural Design Principles',
    price: 99.00,
    published: true
  },
  {
    id: 3,
    title: 'Yoga for Beginners',
    price: 35.00,
    published: true
  },
  {
    id: 4,
    title: 'Rhythms and Melodies',
    price: 20.00,
    published: true
  },
  {
    id: 5,
    title: 'Engineering Basics',
    price: 70.00,
    published: true
  },
  {
    id: 6,
    title: 'Introduction to Filming',
    price: 65.00,
    published: true
  },
  {
    id: 7,
    title: 'Tax Accounting Basics',
    price: 35.00,
    published: true
  }
]

const CoursePage = () => {
  return (
    <section className="p-6 space-y-8">

      <div className="flex justify-between items-center flex-wrap gap-4">
        <input type="search" className="w-60 sm:w-xs border border-slate-300 rounded-md outline-none p-2" placeholder="Filter Courses" />
        <Link to={`/teacher/courses/add`} className="flex items-center gap-2 border py-2 px-4 rounded-md bg-sky-700 transition hover:bg-sky-800 text-white">
          <GoPlusCircle size={18} />
          New Course
        </Link>
      </div>

      <div className="w-full overflow-x-auto border border-slate-200 rounded-md shadow-sm">
        <table className="min-w-5xl w-full text-slate-800 font-medium">
          <thead>
            <tr className="border-b border-slate-200">
              <td> 
                <div className="p-6 flex items-center gap-1 transition duration-300 hover:bg-gray-50">
                  <span className="truncate">Title</span> 
                  <LuArrowUpDown /> 
                </div>
              </td>
              <td> 
                <div className="p-6 flex items-center gap-1 transition duration-300 hover:bg-gray-50">
                  <span className="truncate">Price</span> 
                  <LuArrowUpDown /> 
                </div>
              </td>
              <td> 
                <div className="p-6 flex items-center gap-1 transition duration-300 hover:bg-gray-50">
                  <span className="truncate">Status</span> 
                  <LuArrowUpDown /> 
                </div>
              </td>
              <td className="p-4">
                Actions
              </td>
            </tr>
          </thead>
          <tbody>
            {coursesList.map((course) => (
              <tr key={course.id} className="border-b border-slate-200 transition duration-300 hover:bg-gray-50">
                <td className="p-6 truncate"> {course.title} </td>
                <td className="p-6 truncate"> ${course.price.toFixed(2)} </td>
                <td className="p-4">
                  <span className="bg-sky-700 text-white text-sm py-1 px-3 rounded-full"> 
                    {course.published ? 'Published' : 'UnPublished'} 
                  </span>
                </td>
                <td className="p-6 space-x-2"> 
                  <button className="cursor-pointer">
                    <FaEye size={20} className="hover:text-sky-700 transition" />
                  </button>
                  <button className="cursor-pointer">
                    <MdEdit size={20} className="hover:text-sky-500 transition" />
                  </button>
                  <button className="cursor-pointer">
                    <MdDelete size={20} className="hover:text-red-500 transition" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </section>
  )
}

export default CoursePage;
