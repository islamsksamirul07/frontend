import Dashboard from '../pages/dashboard/Dashboard';
import Login from '../pages/login/Login';
import NotFound from '../pages/not-found/NotFound';

export const routesWithSidebar = [
  // Add routes here that need to be shown inside a sidebar layout
];

export const routes = [
  // Protected routes (no sidebar)
  { path: "/dashboard", element: <Dashboard /> }
];

export const publicRoutes = [
  // Publicly accessible routes
  { path: "/login", element: <Login /> }
];
