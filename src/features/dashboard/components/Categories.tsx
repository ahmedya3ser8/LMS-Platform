import { categoriesList } from "@/shared/constants/categories";
import { Link, useSearchParams } from "react-router-dom";

const Categories = () => {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get("categoryId");
  return (
    <div className="categories flex items-center gap-2 overflow-x-auto pb-2">
      {categoriesList.map((category) => (
        <Link 
          to={`/search?categoryId=${category.id}`} 
          key={category.id} 
          className={`flex items-center gap-2 border border-slate-300 rounded-full py-2 px-3 cursor-pointer transition-all hover:border-sky-700 ${categoryId === category.id && 'border-sky-700 bg-sky-200/20 text-sky-800'}`}
        >
          <category.Icon size={20} />
          <span className="truncate"> {category.name} </span>
        </Link>
      ))}
    </div>
  )
}

export default Categories;
