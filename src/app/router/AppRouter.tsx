import { createBrowserRouter, RouterProvider } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import TeacherLayout from "../layouts/TeacherLayout";

import { DashboardPage, SearchPage } from "@/features/dashboard";
import { AnalyticPage, CoursePage } from "@/features/teacher";

const router = createBrowserRouter([
  {
    path: '',
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />
      },
      {
        path: 'search',
        element: <SearchPage />
      }
    ]
  },
  {
    path: 'teacher',
    element: <TeacherLayout />,
    children: [
      {
        path: 'courses',
        element: <CoursePage />
      },
      {
        path: 'analytics',
        element: <AnalyticPage />
      }
    ]
  },
])

const AppRouter = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default AppRouter;
