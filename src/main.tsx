import { createRoot } from 'react-dom/client';

import { AppRouter } from './app'; 

import './index.css';

createRoot(document.getElementById('root')!).render(
  <AppRouter />
)
