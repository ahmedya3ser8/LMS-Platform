import { CourseCard, coursesList } from "@/shared";
import Categories from "../components/Categories";

const SearchPage = () => {
  return (
    <section className="p-6 space-y-8">

      <Categories />

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {coursesList.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  )
}

export default SearchPage;
