import { CourseCard, coursesList } from "@/shared";

import { FaRegClock } from "react-icons/fa";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

const DashboardPage = () => {
  return (
    <section className="p-6 space-y-6">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <div className="box bg-white border border-slate-300 p-4 flex items-center gap-3 rounded-md">
          <div className="size-10 rounded-full bg-sky-100 text-sky-700 flex justify-center items-center">
            <FaRegClock size={22} />
          </div>
          <div>
            <h3 className="text-slate-700 font-bold"> In Progress </h3>
            <p className="text-sm text-slate-500"> 3 Courses </p>
          </div>
        </div>

        <div className="box bg-white border border-slate-300 p-4 flex items-center gap-3 rounded-md">
          <div className="size-10 rounded-full bg-emerald-100 text-emerald-700 flex justify-center items-center">
            <IoMdCheckmarkCircleOutline size={22} />
          </div>
          <div>
            <h3 className="text-slate-700 font-bold"> Completed </h3>
            <p className="text-sm text-slate-500"> 4 Courses </p>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {coursesList.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

    </section>
  )
}

export default DashboardPage;
