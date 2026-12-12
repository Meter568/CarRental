import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Stack, Typography } from '@mui/material';

import {
    getRentalsForAdminThunk,
    setRentalEmail,
    setRentalId,
} from '../../../entities/rentalsAdmin';
import NotFound from '../../../shared/ui/NotFound/NotFound';
import CustomPagination from '../../../shared/ui/CustomPagination/CustomPagination';
import BookingsFilter from './BookingsFilter';
import BookingsSkeletonLoading from './BookingsSkeletonLoading';
import BookingsCard from './BookingsCard';

const RENTALS_ADMIN_PER_PAGE = 5;

function BookingsPage() {
    const dispatch = useDispatch();
    const { rentals, total, isFetching, error, id, email } = useSelector((state) => state.rentalsAdminData);
    const [page, setPage] = useState(1);

    const pageCount = Math.max(1, Math.ceil(total / RENTALS_ADMIN_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    const getRentals = useCallback(
        (pageNumber, result, rentalId, renterEmail) =>
            dispatch(
                getRentalsForAdminThunk({
                    page: pageNumber,
                    result,
                    id: rentalId,
                    email: renterEmail,
                }),
            ),
        [dispatch],
    );

    useEffect(() => {
        const timerId = setTimeout(() => getRentals(currentPage, RENTALS_ADMIN_PER_PAGE, id, email), 300);
        return () => clearTimeout(timerId);
    }, [getRentals, currentPage, id, email]);

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography
                    variant="h5"
                    component="h5"
                >
                    Rentals
                </Typography>
            </Box>
            {error && (
                <Alert
                    severity="error"
                    sx={{ mb: 2 }}
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={() => getRentals(currentPage, RENTALS_ADMIN_PER_PAGE, id, email)}
                        >
                            Retry
                        </Button>
                    }
                >
                    {error}
                </Alert>
            )}
            <Box
                sx={{
                    display: 'flex',
                    flex: 1,
                    minHeight: 0,
                    gap: 2,
                    alignItems: 'flex-start',
                    flexDirection: { xs: 'column', lg: 'row' },
                }}
            >
                <BookingsFilter
                    id={id}
                    email={email}
                    handleIdChange={(event) => {
                        dispatch(setRentalId(event.target.value));
                        setPage(1);
                    }}
                    handleEmailChange={(event) => {
                        dispatch(setRentalEmail(event.target.value));
                        setPage(1);
                    }}
                />
                <Box
                    sx={{
                        flex: 1,
                        width: '100%',
                        minWidth: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignSelf: 'stretch',
                    }}
                >
                    {isFetching ? (
                        <BookingsSkeletonLoading />
                    ) : rentals.length === 0 && !error ? (
                        <NotFound
                            heading="No rentals found"
                            text="Try changing the search query or create a new rental."
                        />
                    ) : rentals.length === 0 ? null : (
                        <Stack spacing={2.5}>
                            {rentals.map((rental) => (
                                <BookingsCard
                                    key={rental.id}
                                    rental={rental}
                                    handleUpdated={() => {
                                        getRentals(currentPage, RENTALS_ADMIN_PER_PAGE, id, email);
                                    }}
                                />
                            ))}
                        </Stack>
                    )}
                    {total > RENTALS_ADMIN_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={page}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label="Rentals pagination"
                        />
                    )}
                </Box>
            </Box>
        </Box>
    );
}

export default BookingsPage;
