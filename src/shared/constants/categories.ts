import type { IconType } from "react-icons";
import { 
  FcEngineering, 
  FcFilmReel, 
  FcMultipleDevices, 
  FcMusic, 
  FcOldTimeCamera, 
  FcSalesPerformance, 
  FcSportsMode 
} from "react-icons/fc";

export interface ICategory {
  id: string;
  name: string;
  Icon: IconType;
}

export const categoriesList: ICategory[] = [
  {
    id: 'a3f1c9d2',
    name: 'Accounting',
    Icon: FcSalesPerformance
  },
  {
    id: 'b7e2d1a4',
    name: 'Computer Science',
    Icon: FcMultipleDevices
  },
  {
    id: 'c1d9e7a3',
    name: 'Engineering',
    Icon: FcEngineering
  },
  {
    id: 'd4a7b2c9',
    name: 'Filming',
    Icon: FcFilmReel
  },
  {
    id: 'e9c3a1d7',
    name: 'Fitness',
    Icon: FcSportsMode
  },
  {
    id: 'f2b8d4a1',
    name: 'Music',
    Icon: FcMusic
  },
  {
    id: 'a8d2c7b4',
    name: 'Photography',
    Icon: FcOldTimeCamera
  },
];
