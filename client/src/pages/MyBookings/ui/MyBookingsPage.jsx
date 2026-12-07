import { Alert, Box, Chip, Divider, Skeleton, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getRentalsThunk } from '../../../entities/rentals';
import { baseUrlStatic } from '../../../shared/config';
import { CustomPagination } from '../../../shared/ui/CustomPagination';

const formatDate = (value) => {
    if (!value) return '';

    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date(value));
};

const statusColors = {
    pending: 'warning',
    confirmed: 'success',
    active: 'info',
    completed: 'default',
    cancelled: 'error',
};

const RENTALS_PER_PAGE = 5;

function MyBookingsPage() {
    const dispatch = useDispatch();
    const { rentals, total, isFetching, error } = useSelector((state) => state.rentalsData);

    const [page, setPage] = useState(1);
    const pageCount = Math.max(1, Math.ceil(total / RENTALS_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    useEffect(() => {
        dispatch(getRentalsThunk(currentPage, RENTALS_PER_PAGE));
    }, [dispatch, currentPage]);

    return (
        <Box
            sx={{
                width: '100%',
                maxWidth: 1100,
                mx: 'auto',
                mt: { xs: '76px', sm: '90px' },
                py: { xs: 4, md: 7 },
                px: { xs: 2, sm: 3 },
            }}
        >
            <Typography
                component="h3"
                variant="h3"
                sx={{ mb: 3, fontSize: { xs: 32, md: 40 }, fontWeight: 700 }}
            >
                My bookings
            </Typography>

            {error && (
                <Alert
                    severity="error"
                    sx={{ mb: 3 }}
                >
                    {error}
                </Alert>
            )}

            {isFetching ? (
                <Stack spacing={2}>
                    {[1, 2, 3, 4, 5].map((item) => (
                        <Skeleton
                            key={item}
                            variant="rectangular"
                            height={210}
                            sx={{ borderRadius: 2 }}
                        />
                    ))}
                </Stack>
            ) : rentals.length === 0 ? (
                <Box
                    sx={{
                        py: 8,
                        textAlign: 'center',
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 2,
                    }}
                >
                    <Typography
                        variant="h6"
                        fontWeight={700}
                    >
                        No bookings yet
                    </Typography>
                    <Typography
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        Your future and completed rentals will appear here.
                    </Typography>
                </Box>
            ) : (
                <Box>
                    <Stack spacing={2.5}>
                        {rentals.map((rental) => (
                            <Box
                                key={rental.id}
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: {
                                        xs: '1fr',
                                        md: '220px minmax(0, 1fr) 180px',
                                    },
                                    alignItems: 'stretch',
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    borderRadius: 2,
                                    overflow: 'hidden',
                                    bgcolor: 'background.paper',
                                    boxShadow: '0 8px 24px rgba(8, 22, 39, 0.06)',
                                }}
                            >
                                <Box
                                    sx={{
                                        minHeight: { xs: 190, md: '100%' },
                                        bgcolor: 'grey.100',
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={`${baseUrlStatic}/cars/${rental.car?.image}`}
                                        alt={`${rental.car?.brand ?? ''} ${rental.car?.model ?? ''}`}
                                        sx={{
                                            width: '100%',
                                            height: '100%',
                                            minHeight: { xs: 190, md: 210 },
                                            objectFit: 'cover',
                                            display: 'block',
                                        }}
                                    />
                                </Box>

                                <Box sx={{ p: { xs: 2.5, sm: 3 } }}>
                                    <Typography
                                        variant="h6"
                                        fontWeight={700}
                                    >
                                        {rental.car?.brand} {rental.car?.model}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ mb: 2 }}
                                    >
                                        {rental.car?.year} · {rental.car?.type}
                                    </Typography>

                                    <Stack
                                        direction={{ xs: 'column', sm: 'row' }}
                                        spacing={{ xs: 1.5, sm: 3 }}
                                        sx={{ alignItems: { sm: 'flex-start' } }}
                                    >
                                        <Box sx={{ minWidth: 120 }}>
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                sx={{ textTransform: 'uppercase' }}
                                            >
                                                Booking
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                fontWeight={700}
                                            >
                                                #{rental.id}
                                            </Typography>
                                            <Chip
                                                label={rental.status}
                                                size="small"
                                                color={statusColors[rental.status] || 'default'}
                                                sx={{ mt: 0.75, textTransform: 'capitalize' }}
                                            />
                                        </Box>

                                        <Divider
                                            orientation="vertical"
                                            flexItem
                                            sx={{ display: { xs: 'none', sm: 'block' } }}
                                        />

                                        <Box>
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                sx={{ textTransform: 'uppercase' }}
                                            >
                                                Rental period
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                fontWeight={700}
                                            >
                                                {formatDate(rental.pickUpDate)} — {formatDate(rental.returnDate)}
                                            </Typography>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                sx={{ textTransform: 'uppercase', mt: 1.5, display: 'block' }}
                                            >
                                                Pick-up location
                                            </Typography>
                                            <Typography variant="body2">{rental.location}</Typography>
                                        </Box>
                                    </Stack>
                                </Box>

                                <Box
                                    sx={{
                                        p: { xs: 2.5, sm: 3 },
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        alignItems: { xs: 'flex-start', md: 'flex-end' },
                                        textAlign: { md: 'right' },
                                        borderLeft: { xs: 0, md: '1px solid' },
                                        borderTop: { xs: '1px solid', md: 0 },
                                        borderColor: 'divider',
                                        bgcolor: '#fbfcfd',
                                    }}
                                >
                                    <Box>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            sx={{ textTransform: 'uppercase' }}
                                        >
                                            Total price
                                        </Typography>
                                        <Typography
                                            variant="h5"
                                            fontWeight={800}
                                        >
                                            ${Number(rental.totalAmount).toFixed(2)}
                                        </Typography>
                                    </Box>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ mt: { xs: 2, md: 0 } }}
                                    >
                                        Booked on {formatDate(rental.createdAt)}
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Stack>
                    {total > RENTALS_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={currentPage}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label="Rentals pagination"
                        />
                    )}
                </Box>
            )}
        </Box>
    );
}

export default MyBookingsPage;
