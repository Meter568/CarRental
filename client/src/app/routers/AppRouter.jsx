import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayount from '../layouts/MainLayount';
import { HomePage } from '../../pages/Home';

const router = createBrowserRouter([
    {
        element: <MainLayount />,
        children: [
            {
                path: '/',
                element: <HomePage />,
            },
        ],
    },
]);

export const AppRouter = () => {
    return <RouterProvider router={router} />;
};
