import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Alert, Box, Button, Skeleton, Stack, Typography } from '@mui/material';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';

import * as API from '../../../shared/api';
import MetricsDashboard from './MetricsDashboard';
import RentalCardDashboard from './RentalCardDashboard';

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
            <MetricsDashboard
                counts={counts}
                isLoading={isLoading}
            />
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
                            <RentalCardDashboard
                                key={rental.id}
                                rental={rental}
                            />
                        ))}
                    </Stack>
                )}
            </Box>
        </Box>
    );
}

export default AdminDashboardPage;
