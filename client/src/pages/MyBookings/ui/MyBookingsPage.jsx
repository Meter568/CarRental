import { Alert, Box, Skeleton, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getRentalsThunk } from '../../../entities/rentals';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import BookingCard from './BookingCard';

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
                            <BookingCard
                                key={rental.id}
                                rental={rental}
                            />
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
