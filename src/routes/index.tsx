import { createBrowserRouter } from 'react-router-dom';
import Layout from '../layout/Layout';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';

export const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
];

export const router = createBrowserRouter(routes);
