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

const statusPaymentColors = {
    pending: 'warning',
    succeeded: 'success',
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
                                component="article"
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: {
                                        xs: '1fr',
                                        md: 'minmax(0, 1fr) 248px',
                                    },
                                    alignItems: 'stretch',
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    borderRadius: 2,
                                    overflow: 'hidden',
                                    bgcolor: 'background.paper',
                                    boxShadow: '0 6px 20px rgba(8, 22, 39, 0.055)',
                                }}
                            >
                                <Box
                                    sx={{
                                        display: 'grid',
                                        gridTemplateColumns: { xs: '1fr', sm: '200px minmax(0, 1fr)' },
                                        minWidth: 0,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            aspectRatio: { xs: '16 / 9', sm: 'auto' },
                                            height: { sm: '100%' },
                                            minHeight: { sm: 220 },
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
                                                objectFit: 'cover',
                                            }}
                                        />
                                    </Box>

                                    <Box sx={{ p: { xs: 2.5, sm: 3 } }}>
                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            sx={{
                                                mb: 1.5,
                                                flexWrap: 'wrap',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                            }}
                                        >
                                            <Typography
                                                variant="overline"
                                                color="text.secondary"
                                            >
                                                Booking #{rental.id}
                                            </Typography>
                                            <Chip
                                                label={rental.status || 'unknown'}
                                                size="small"
                                                color={statusColors[rental.status] || 'default'}
                                                sx={{ textTransform: 'capitalize' }}
                                            />
                                        </Stack>
                                        <Typography
                                            variant="h6"
                                            component="h2"
                                            fontWeight={700}
                                            sx={{ lineHeight: 1.25 }}
                                        >
                                            {rental.car?.brand} {rental.car?.model}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mt: 0.5 }}
                                        >
                                            {rental.car?.year} · {rental.car?.type}
                                        </Typography>

                                        <Box
                                            sx={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                                                gap: 1.5,
                                                mt: 2.5,
                                                p: 1.5,
                                                borderRadius: 1,
                                                bgcolor: '#f1f7f3',
                                            }}
                                        >
                                            <Box sx={{ minWidth: 0 }}>
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Pick-up
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    fontWeight={700}
                                                >
                                                    {formatDate(rental.pickUpDate)}
                                                </Typography>
                                            </Box>
                                            <Box sx={{ minWidth: 0 }}>
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Return
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    fontWeight={700}
                                                >
                                                    {formatDate(rental.returnDate)}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <Box sx={{ mt: 2 }}>
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >
                                                Pick-up location
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                fontWeight={600}
                                            >
                                                {rental.location || 'Not specified'}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Box>

                                <Box
                                    sx={{
                                        p: { xs: 2.5, sm: 3 },
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        alignItems: 'stretch',
                                        borderLeft: { xs: 0, md: '1px solid' },
                                        borderTop: { xs: '1px solid', md: 0 },
                                        borderColor: 'divider',
                                        bgcolor: '#f7faf8',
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
                                            variant="h4"
                                            fontWeight={800}
                                            sx={{ mt: 0.25, lineHeight: 1.1 }}
                                        >
                                            ${Number(rental.totalAmount).toFixed(2)}
                                        </Typography>
                                        <Divider sx={{ my: 2 }} />
                                        <Stack
                                            spacing={0.75}
                                            sx={{ width: '100%' }}
                                        >
                                            <Stack
                                                direction="row"
                                                spacing={1}
                                                sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                                            >
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Payment
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    fontWeight={600}
                                                    sx={{ textTransform: 'capitalize' }}
                                                >
                                                    {rental.paymentMethod || 'Unknown'}
                                                </Typography>
                                            </Stack>
                                            <Stack
                                                direction="row"
                                                spacing={1}
                                                sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                                            >
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Status
                                                </Typography>
                                                <Chip
                                                    label={rental.paymentStatus || 'Unknown'}
                                                    size="small"
                                                    color={statusPaymentColors[rental.paymentStatus] || 'default'}
                                                    sx={{ textTransform: 'capitalize' }}
                                                />
                                            </Stack>
                                        </Stack>
                                    </Box>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ mt: 2 }}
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
