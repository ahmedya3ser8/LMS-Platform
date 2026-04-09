import { FaChartBar, FaList, FaRegCompass } from "react-icons/fa";
import { FiLayout } from "react-icons/fi";

export const guestRoutes = [
  {
    id: 1,
    Icon: FiLayout,
    text: 'Dashboard',
    path: '/'
  },
  {
    id: 2,
    Icon: FaRegCompass,
    text: 'Browse',
    path: '/search'
  },
];

export const teacherRoutes = [
  {
    id: 3,
    Icon: FaList,
    text: 'Courses',
    path: '/teacher/courses'
  },
  {
    id: 4,
    Icon: FaChartBar,
    text: 'Analytics',
    path: '/teacher/analytics'
  },
]