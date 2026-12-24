import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { StopsRoute } from './routes/stops.tsx';
import { AboutRoute } from './routes/about.tsx';

const router = createBrowserRouter(
    [
        { path: '/', element: <StopsRoute /> },
        { path: '/about', element: <AboutRoute /> },
    ],
    {
        basename: '/tram-stops',
    },
);

export const AppRouter = () => <RouterProvider router={router} />;
