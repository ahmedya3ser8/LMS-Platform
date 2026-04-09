import type { ICourse } from "../constants/courses";

import { LuBookOpen } from "react-icons/lu";

const CourseCard = ({ course }: { course: ICourse }) => {
  return (
    <div className="course-card hover:shadow-sm transition-all overflow-hidden rounded-lg p-3 border border-slate-300 space-y-4">

      <div className="image aspect-video rounded-md overflow-hidden">
        <img src={course.image} className="w-full object-cover" alt="course-image" />
      </div>

      <div className="flex flex-col gap-2">

        <h3 className="text-lg md:text-base font-medium line-clamp-2">
          {course.title}
        </h3>

        <p className="text-xs text-slate-500">
          {course.category}
        </p>

        <div className="chapter flex items-center gap-2">
          <div className="bg-sky-100 text-sky-700 size-8 rounded-full flex justify-center items-center">
            <LuBookOpen size={18} />
          </div>
          <span className="text-slate-500 text-sm"> 
            {course.chapters} Chapters 
          </span>
        </div>

        {/* <p className="text-slate-700 text-lg"> $123,25 </p> */}

        <div className="border border-slate-300 h-2 rounded-full">
          <span 
            className={`block ${course.progress === 100 ? 'bg-emerald-700' : 'bg-sky-700'} h-full rounded-s-full`} 
            style={{ width: `${course.progress}%` }}
          />
        </div>

        <div className={`${course.progress === 100 ? 'text-emerald-700' : 'text-sky-700'} font-semibold`}>
          {course.progress}% Completed
        </div>

      </div>

    </div>
  )
}

export default CourseCard;
