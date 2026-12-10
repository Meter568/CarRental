import { Avatar, Box, Button, List, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import BallotOutlinedIcon from '@mui/icons-material/BallotOutlined';
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
import LocationCityOutlinedIcon from '@mui/icons-material/LocationCityOutlined';
import { useSelector } from 'react-redux';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

import { baseUrlStatic } from '../../shared/config';
import {
    CustomBrandIcon,
    CustomEngineIcon,
    CustomTransmissionIcon,
    CustomCarIcon,
    CustomTypeIcon,
} from '../../shared/ui/icons';
import { useEffect } from 'react';

function AdminLayout() {
    const navigate = useNavigate();
    const { data, isAuthenticated, isInitializing } = useSelector((state) => state.userData);

    useEffect(() => {
        if (!isInitializing && (!isAuthenticated || !['admin', 'owner'].includes(data.role))) {
            navigate('/');
        }
    }, [data.role, isAuthenticated, isInitializing, navigate]);

    const links = [
        { id: 1, name: 'Dashboard', to: '/admin-panel/dashboard', icon: <DashboardOutlinedIcon fontSize="small" /> },
        { id: 2, name: 'Manage Users', to: '/admin-panel/users', icon: <PeopleAltOutlinedIcon fontSize="small" /> },
        ...(data?.role === 'owner'
            ? [
                  {
                      id: 3,
                      name: 'Manage Admins',
                      to: '/admin-panel/admins',
                      icon: <AdminPanelSettingsOutlinedIcon fontSize="small" />,
                  },
              ]
            : []),
        { id: 4, name: 'Manage Cars', to: '/admin-panel/cars', icon: <CustomCarIcon fontSize="small" /> },
        {
            id: 5,
            name: 'Manage Bookings',
            to: '/admin-panel/bookings',
            icon: <BallotOutlinedIcon fontSize="small" />,
        },
        { id: 6, name: 'Manage Types', to: '/admin-panel/types', icon: <CustomTypeIcon fontSize="small" /> },
        {
            id: 7,
            name: 'Manage Transmissions',
            to: '/admin-panel/transmissions',
            icon: <CustomTransmissionIcon fontSize="small" />,
        },
        {
            id: 8,
            name: 'Manage Engines',
            to: '/admin-panel/engines',
            icon: <CustomEngineIcon fontSize="small" />,
        },
        {
            id: 9,
            name: 'Manage Brands',
            to: '/admin-panel/brands',
            icon: <CustomBrandIcon fontSize="small" />,
        },
        {
            id: 10,
            name: 'Manage Countries',
            to: '/admin-panel/countries',
            icon: <PublicOutlinedIcon fontSize="small" />,
        },
        {
            id: 11,
            name: 'Manage Locations',
            to: '/admin-panel/locations',
            icon: <LocationCityOutlinedIcon fontSize="small" />,
        },
    ];

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#f3f5f7', color: '#172532' }}>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mx: 'auto',
                    width: '100%',
                    maxWidth: 1800,
                    minHeight: 100,
                    px: { xs: 2, sm: 4, lg: 6 },
                    py: 2,
                    bgcolor: '#fff',
                    borderBottom: '1px solid #e2e7eb',
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
                    <Button
                        component={NavLink}
                        to="/"
                        variant="outlined"
                        size="small"
                        aria-label="Back to home"
                        startIcon={<ArrowBackOutlinedIcon />}
                        sx={{ minWidth: { xs: 40, sm: 'auto' }, px: { xs: 1, sm: 1.5 } }}
                    >
                        <Box
                            component="span"
                            sx={{ display: { xs: 'none', sm: 'inline' } }}
                        >
                            Back to site
                        </Box>
                    </Button>
                    <Avatar
                        src={data?.image ? `${baseUrlStatic}/users/${data.image}` : undefined}
                        alt={data?.fullName || 'Admin'}
                        sx={{ width: 42, height: 42, bgcolor: '#133958' }}
                    />
                    <Box>
                        <Typography
                            variant="body2"
                            sx={{ color: '#687783' }}
                        >
                            Welcome,
                        </Typography>
                        <Typography
                            variant="subtitle1"
                            sx={{ fontWeight: 700, lineHeight: 1.25 }}
                        >
                            {data?.fullName || 'Administrator'}
                        </Typography>
                    </Box>
                </Box>
                <Box
                    component="img"
                    src="/images/logo.png"
                    alt="Logo"
                    sx={{
                        width: { xs: 54, sm: 66 },
                        height: { xs: 54, sm: 66 },
                        objectFit: 'contain',
                        flexShrink: 0,
                    }}
                />
            </Box>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '250px minmax(0, 1fr)' },
                    gap: { xs: 2, md: 3 },
                    maxWidth: 1800,
                    mx: 'auto',
                    px: { xs: 2, md: 0 },
                    py: { xs: 2, md: 4 },
                }}
            >
                <Box
                    component="nav"
                    aria-label="Admin navigation"
                    sx={{
                        alignSelf: 'start',
                        p: 1.5,
                        bgcolor: '#fff',
                        border: '1px solid #e2e7eb',
                        borderRadius: 1,
                    }}
                >
                    <Typography
                        variant="overline"
                        sx={{ px: 1.5, color: '#687783', fontWeight: 700 }}
                    >
                        Administration
                    </Typography>
                    <List
                        disablePadding
                        sx={{ mt: 0.75 }}
                    >
                        {links.map((link) => (
                            <ListItemButton
                                key={link.id}
                                component={NavLink}
                                to={link.to}
                                end
                                sx={{
                                    position: 'relative',
                                    borderRadius: 1,
                                    color: '#42515d',
                                    '&.active': { bgcolor: '#eaf0f4', color: '#081627' },
                                    '&.active::after': {
                                        content: '""',
                                        position: 'absolute',
                                        right: 0,
                                        width: 3,
                                        height: '100%',
                                        borderRadius: '3px 0 0 3px',
                                        bgcolor: '#133958',
                                    },
                                    '&:hover': { bgcolor: '#f3f5f7' },
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 38, color: 'inherit' }}>{link.icon}</ListItemIcon>
                                <ListItemText primary={link.name} />
                            </ListItemButton>
                        ))}
                    </List>
                </Box>
                <Box
                    component="main"
                    sx={{
                        minWidth: 0,
                        minHeight: 460,
                        p: { xs: 2, sm: 3 },
                        bgcolor: '#fff',
                        border: '1px solid #e2e7eb',
                        borderRadius: 1,
                    }}
                >
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}

export default AdminLayout;
