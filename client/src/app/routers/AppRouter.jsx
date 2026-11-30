import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayount from '../layouts/MainLayount';
import { HomePage } from '../../pages/Home';
import AuthLayout from '../layouts/AuthLayout';
import { RegisterPage } from '../../pages/Register';
import { LoginPage } from '../../pages/Login';
import { ProfilePage } from '../../pages/Profile';
import AdminLayout from '../layouts/AdminLayout';
import { AdminUsers } from '../../pages/AdminUsers';

const router = createBrowserRouter([
    {
        element: <MainLayount />,
        children: [
            {
                path: '/',
                element: <HomePage />,
            },
            {
                path: '/profile',
                element: <ProfilePage />,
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
    {
        path: '/admin-panel',
        element: <AdminLayout />,
        children: [
            {
                path: 'users',
                element: <AdminUsers />,
            },
        ],
    },
]);

export const AppRouter = () => {
    return <RouterProvider router={router} />;
};
