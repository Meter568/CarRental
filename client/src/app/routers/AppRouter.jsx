import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import MainLayount from '../layouts/MainLayount';
import { HomePage } from '../../pages/Home';
import AuthLayout from '../layouts/AuthLayout';
import { RegisterPage } from '../../pages/Register';
import { LoginPage } from '../../pages/Login';
import { ProfilePage } from '../../pages/Profile';
import AdminLayout from '../layouts/AdminLayout';
import { AdminUsersPage } from '../../pages/AdminUsers';
import { AdminsPage } from '../../pages/Admins';
import { CountriesPage } from '../../pages/Countries';
import { BrandsPage } from '../../pages/Brands';
import { EnginesPage } from '../../pages/Engines';
import { TransmissionsPage } from '../../pages/Transmissions';
import { TypesPage } from '../../pages/Types';
import { CarsAdminPage } from '../../pages/CarsAdmin';
import { CarsPage } from '../../pages/Cars';
import { CarPage } from '../../pages/Car';
import { MyBookingsPage } from '../../pages/MyBookings';
import { LocationsAdminPage } from '../../pages/LocationsAdmin';
import { BookingsPage } from '../../pages/Bookings';
import { AdminDashboardPage } from '../../pages/AdminDashboard';
import { AboutUsPage } from '../../pages/AboutUs';
import { ResetPasswordPage } from '../../pages/ResetPassword';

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
            {
                path: '/cars',
                element: <CarsPage />,
            },
            {
                path: '/cars/:id',
                element: <CarPage />,
            },
            {
                path: '/my-bookings',
                element: <MyBookingsPage />,
            },
            {
                path: '/about',
                element: <AboutUsPage />,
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
            {
                path: '/reset',
                element: <ResetPasswordPage />,
            },
        ],
    },
    {
        path: '/admin-panel',
        element: <AdminLayout />,
        children: [
            {
                path: 'dashboard',
                element: <AdminDashboardPage />,
            },
            {
                path: 'users',
                element: <AdminUsersPage />,
            },
            {
                path: 'admins',
                element: <AdminsPage />,
            },
            {
                path: 'countries',
                element: <CountriesPage />,
            },
            {
                path: 'brands',
                element: <BrandsPage />,
            },
            {
                path: 'engines',
                element: <EnginesPage />,
            },
            {
                path: 'transmissions',
                element: <TransmissionsPage />,
            },
            {
                path: 'types',
                element: <TypesPage />,
            },
            {
                path: 'cars',
                element: <CarsAdminPage />,
            },
            {
                path: 'locations',
                element: <LocationsAdminPage />,
            },
            {
                path: 'bookings',
                element: <BookingsPage />,
            },
        ],
    },
]);

export const AppRouter = () => {
    return <RouterProvider router={router} />;
};
