import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { StopsRoute } from './routes/stops.tsx';

const router = createBrowserRouter([{ path: '*', element: <StopsRoute /> }]);

export const AppRouter = () => <RouterProvider router={router} />;
