import course from '@/assets/course.jpg';

export interface ICourse {
  id: number;
  title: string;
  category: string;
  chapters: number;
  progress: number;
  image: string;
}

export const coursesList: ICourse[] = [
  {
    id: 1,
    title: "Advanced Web Development",
    category: "Engineering",
    chapters: 2,
    progress: 30,
    image: course,
  },
  {
    id: 2,
    title: "React Mastery",
    category: "Frontend",
    chapters: 5,
    progress: 60,
    image: course,
  },
  {
    id: 3,
    title: "Node.js API Development",
    category: "Backend",
    chapters: 4,
    progress: 45,
    image: course,
  },
  {
    id: 4,
    title: "UI/UX Design Basics",
    category: "Design",
    chapters: 3,
    progress: 80,
    image: course,
  },
  {
    id: 5,
    title: "Database Fundamentals",
    category: "Database",
    chapters: 6,
    progress: 100,
    image: course,
  },
  {
    id: 6,
    title: "TypeScript Essentials",
    category: "Programming",
    chapters: 3,
    progress: 50,
    image: course,
  },
  {
    id: 7,
    title: "Next.js Full Guide",
    category: "Frontend",
    chapters: 7,
    progress: 70,
    image: course,
  },
];
