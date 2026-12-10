import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Alert, Box, Button, Chip, Skeleton, Stack, Typography } from '@mui/material';
import DirectionsCarFilledOutlinedIcon from '@mui/icons-material/DirectionsCarFilledOutlined';
import BallotOutlinedIcon from '@mui/icons-material/BallotOutlined';
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';

import * as API from '../../../shared/api';
import { baseUrlStatic } from '../../../shared/config';

const formatDate = (value) => {
    if (!value) return '—';

    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date(value));
};

const getErrorMessage = (error) => error?.response?.data || error?.message || 'Failed to load dashboard data';

function AdminDashboardPage() {
    const [counts, setCounts] = useState({ cars: 0, rentals: 0, pending: 0, confirmed: 0 });
    const [recentRentals, setRecentRentals] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadDashboard = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const [cars, rentals, pending, confirmed, recent] = await Promise.all([
                API.getTotalCountCars(),
                API.getTotalCountRentals(),
                API.getTotalCountPendingRentals(),
                API.getTotalCountConfirmedRentals(),
                API.getRentalsForAdmin({ page: 1, result: 5, id: '', email: '' }),
            ]);

            setCounts({
                cars: Number(cars.data) || 0,
                rentals: Number(rentals.data) || 0,
                pending: Number(pending.data) || 0,
                confirmed: Number(confirmed.data) || 0,
            });
            setRecentRentals(recent.data?.rentals || []);
        } catch (loadError) {
            setError(getErrorMessage(loadError));
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        let isActive = true;

        const loadInitialDashboard = async () => {
            try {
                const [cars, rentals, pending, confirmed, recent] = await Promise.all([
                    API.getTotalCountCars(),
                    API.getTotalCountRentals(),
                    API.getTotalCountPendingRentals(),
                    API.getTotalCountConfirmedRentals(),
                    API.getRentalsForAdmin({ page: 1, result: 5, id: '', email: '' }),
                ]);

                if (!isActive) return;

                setCounts({
                    cars: Number(cars.data) || 0,
                    rentals: Number(rentals.data) || 0,
                    pending: Number(pending.data) || 0,
                    confirmed: Number(confirmed.data) || 0,
                });
                setRecentRentals(recent.data?.rentals || []);
            } catch (loadError) {
                if (isActive) setError(getErrorMessage(loadError));
            } finally {
                if (isActive) setIsLoading(false);
            }
        };

        loadInitialDashboard();

        return () => {
            isActive = false;
        };
    }, []);

    const metrics = [
        {
            label: 'Total cars',
            value: counts.cars,
            icon: <DirectionsCarFilledOutlinedIcon />,
            color: '#133958',
            background: '#edf3f7',
            to: '/admin-panel/cars',
        },
        {
            label: 'Total rentals',
            value: counts.rentals,
            icon: <BallotOutlinedIcon />,
            color: '#2563a3',
            background: '#edf5fc',
            to: '/admin-panel/bookings',
        },
        {
            label: 'Pending',
            value: counts.pending,
            icon: <PendingActionsOutlinedIcon />,
            color: '#a05a16',
            background: '#fff6e8',
            to: '/admin-panel/bookings',
        },
        {
            label: 'Confirmed',
            value: counts.confirmed,
            icon: <TaskAltOutlinedIcon />,
            color: '#26734d',
            background: '#edf8f2',
            to: '/admin-panel/bookings',
        },
    ];

    return (
        <Box>
            <Box sx={{ mb: 3 }}>
                <Typography
                    variant="h5"
                    component="h1"
                    sx={{ fontWeight: 800 }}
                >
                    Dashboard
                </Typography>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                >
                    Overview of your rental fleet and bookings
                </Typography>
            </Box>

            {error && (
                <Alert
                    severity="error"
                    sx={{ mb: 3 }}
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={loadDashboard}
                        >
                            Retry
                        </Button>
                    }
                >
                    {typeof error === 'string' ? error : 'Failed to load dashboard data'}
                </Alert>
            )}

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(2, minmax(0, 1fr))',
                        xl: 'repeat(4, minmax(0, 1fr))',
                    },
                    gap: 2,
                    mb: 3,
                }}
            >
                {metrics.map((metric) => (
                    <Box
                        component={NavLink}
                        to={metric.to}
                        key={metric.label}
                        sx={{
                            minHeight: 150,
                            p: 2.5,
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: 2,
                            color: 'inherit',
                            textDecoration: 'none',
                            bgcolor: 'background.paper',
                            transition: 'transform 160ms ease, boxShadow 160ms ease',
                            '&:hover': {
                                transform: 'translateY(-2px)',
                                boxShadow: '0 10px 24px rgba(8,22,39,.08)',
                            },
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <Box
                                sx={{
                                    width: 44,
                                    height: 44,
                                    display: 'grid',
                                    placeItems: 'center',
                                    borderRadius: 2,
                                    color: metric.color,
                                    bgcolor: metric.background,
                                }}
                            >
                                {metric.icon}
                            </Box>
                            <ArrowForwardOutlinedIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                        </Box>
                        {isLoading ? (
                            <Skeleton
                                width={70}
                                height={48}
                                sx={{ mt: 1 }}
                            />
                        ) : (
                            <Typography
                                variant="h4"
                                sx={{ mt: 1, fontWeight: 800, lineHeight: 1 }}
                            >
                                {metric.value}
                            </Typography>
                        )}
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 1, fontWeight: 600 }}
                        >
                            {metric.label}
                        </Typography>
                    </Box>
                ))}
            </Box>

            <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography
                        variant="h6"
                        sx={{ fontWeight: 800 }}
                    >
                        Recent bookings
                    </Typography>
                    <Button
                        component={NavLink}
                        to="/admin-panel/bookings"
                        endIcon={<ArrowForwardOutlinedIcon />}
                    >
                        View all
                    </Button>
                </Box>

                {isLoading ? (
                    <Stack spacing={1.5}>
                        {[1, 2, 3].map((item) => (
                            <Skeleton
                                key={item}
                                variant="rectangular"
                                height={86}
                                sx={{ borderRadius: 2 }}
                            />
                        ))}
                    </Stack>
                ) : recentRentals.length === 0 ? (
                    <Box
                        sx={{
                            p: 4,
                            textAlign: 'center',
                            border: '1px dashed',
                            borderColor: 'divider',
                            borderRadius: 2,
                        }}
                    >
                        <Typography color="text.secondary">No bookings found</Typography>
                    </Box>
                ) : (
                    <Stack spacing={1.5}>
                        {recentRentals.map((rental) => (
                            <Box
                                key={rental.id}
                                component="article"
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: { xs: '64px minmax(0, 1fr)', sm: '84px minmax(0, 1fr) auto' },
                                    alignItems: 'center',
                                    gap: 2,
                                    p: 1.5,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    borderRadius: 2,
                                    bgcolor: 'background.paper',
                                }}
                            >
                                <Box
                                    component="img"
                                    src={`${baseUrlStatic}/cars/${rental.car?.image}`}
                                    alt={`${rental.car?.brand ?? ''} ${rental.car?.model ?? ''}`}
                                    sx={{
                                        width: '100%',
                                        height: { xs: 64, sm: 84 },
                                        objectFit: 'cover',
                                        borderRadius: 1.5,
                                        bgcolor: 'grey.100',
                                    }}
                                />
                                <Box sx={{ minWidth: 0 }}>
                                    <Typography
                                        variant="subtitle1"
                                        sx={{ fontWeight: 800 }}
                                        noWrap
                                    >
                                        {rental.car?.brand} {rental.car?.model}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        noWrap
                                    >
                                        #{rental.id} · {formatDate(rental.pickUpDate)} — {formatDate(rental.returnDate)}
                                    </Typography>
                                    {rental.renterEmail && (
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            noWrap
                                            sx={{ display: 'block', mt: 0.25 }}
                                        >
                                            {rental.renterEmail}
                                        </Typography>
                                    )}
                                </Box>
                                <Chip
                                    label={rental.status || 'pending'}
                                    size="small"
                                    sx={{
                                        gridColumn: { xs: '2', sm: 'auto' },
                                        justifySelf: { xs: 'start', sm: 'end' },
                                        textTransform: 'capitalize',
                                        fontWeight: 700,
                                    }}
                                />
                            </Box>
                        ))}
                    </Stack>
                )}
            </Box>
        </Box>
    );
}

export default AdminDashboardPage;
