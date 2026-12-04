import { createBrowserRouter, Navigate } from 'react-router-dom';
import { App } from './App.jsx';
import { Home } from './pages/Home.jsx';
import { About } from './pages/About.jsx';
import { Labs } from './pages/Labs.jsx';
import { Music } from './pages/Music.jsx';
import { NotFound } from './pages/NotFound.jsx';
import { ErrorPage } from './pages/ErrorPage.jsx';

export const routes = [
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: 'home', element: <Navigate to="/" replace /> },
      { path: 'about', element: <About /> },
      { path: 'labs', element: <Labs /> },
      // Kept so previously published /tech links keep resolving.
      { path: 'tech', element: <Navigate to="/labs" replace /> },
      { path: 'music', element: <Music /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
