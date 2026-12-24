import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { StopsRoute } from './routes/stops.tsx';
import { AboutRoute } from './routes/about.tsx';

const router = createBrowserRouter([
    { path: '/', element: <StopsRoute /> },
    { path: '/about', element: <AboutRoute /> },
]);

export const AppRouter = () => <RouterProvider router={router} />;
