import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayount from '../layouts/MainLayount';
import { HomePage } from '../../pages/Home';
import AuthLayout from '../layouts/AuthLayout';
import { RegisterPage } from '../../pages/Register';
import { LoginPage } from '../../pages/Login';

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
    {
        element: <AuthLayout />,
        children: [
            {
                path: '/signin',
                element: <LoginPage />,
            },
            {
                path: '/signup',
                element: <RegisterPage />,
            },
        ],
    },
]);

export const AppRouter = () => {
    return <RouterProvider router={router} />;
};
