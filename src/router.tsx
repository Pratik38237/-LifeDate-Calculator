import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout';
import { AnniversaryPage } from './pages/AnniversaryPage';
import { ComparePage } from './pages/ComparePage';
import { EmbedPage } from './pages/EmbedPage';
import { HomePage } from './pages/HomePage';
import { PregnancyPage } from './pages/PregnancyPage';
import { SchoolPage } from './pages/SchoolPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'compare', element: <ComparePage /> },
      { path: 'anniversary', element: <AnniversaryPage /> },
      { path: 'pregnancy', element: <PregnancyPage /> },
      { path: 'school', element: <SchoolPage /> },
      { path: 'embed', element: <EmbedPage /> },
    ],
  },
]);
