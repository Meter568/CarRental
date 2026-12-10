import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    getRentalsForAdminThunk,
    setRentalEmail,
    setRentalId,
    changeRentalStatusThunk,
    changePaymentStatusThunk,
} from '../../../entities/rentalsAdmin';
import {
    Alert,
    Box,
    Button,
    Divider,
    Grid,
    IconButton,
    MenuItem,
    Paper,
    Select,
    Skeleton,
    Stack,
    TextField,
    Tooltip,
    Typography,
} from '@mui/material';
import NotFound from '../../../shared/ui/NotFound/NotFound';
import CustomPagination from '../../../shared/ui/CustomPagination/CustomPagination';
import toast from 'react-hot-toast';
import { baseUrlStatic } from '../../../shared/config';
import * as API from '../../../shared/api';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

const RENTALS_ADMIN_PER_PAGE = 5;
const RENTAL_STATUSES = ['pending', 'confirmed', 'active', 'completed', 'cancelled'];
const PAYMENT_STATUSES = ['pending', 'succeeded', 'cancelled'];
const RENTAL_SKELETON_KEYS = ['one', 'two', 'three', 'four', 'five'];

const formatDate = (value) => {
    if (!value) return '';

    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date(value));
};

function BookingsPage() {
    const dispatch = useDispatch();
    const { rentals, total, isFetching, error, id, email } = useSelector((state) => state.rentalsAdminData);

    const [page, setPage] = useState(1);

    const [pendingRentalId, setPendingRentalId] = useState(null);

    const pageCount = Math.max(1, Math.ceil(total / RENTALS_ADMIN_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    const getRentals = useCallback(
        (pageNumber, result, id, email) => dispatch(getRentalsForAdminThunk({ page: pageNumber, result, id, email })),
        [dispatch],
    );

    useEffect(() => {
        const timerId = setTimeout(() => getRentals(currentPage, RENTALS_ADMIN_PER_PAGE, id, email), 300);
        return () => clearTimeout(timerId);
    }, [getRentals, currentPage, id, email]);

    const handleUpdateRentalStatus = async (rentalId, newStatus) => {
        console.log(newStatus);
        try {
            await dispatch(changeRentalStatusThunk({ id: rentalId, body: { status: newStatus } })).unwrap();
            toast.success('Status updated successfully');
        } catch (error) {
            toast.error(error?.message || String(error));
        }
    };

    const handleUpdatePaymentStatus = async (rentalId, newPaymentStatus) => {
        try {
            await dispatch(changePaymentStatusThunk({ id: rentalId, body: { status: newPaymentStatus } })).unwrap();
            toast.success('Payment status updated successfully');
        } catch (error) {
            toast.error(error?.message || String(error));
        }
    };

    const handleDelete = async (rentalId) => {
        if (window.confirm(`Delete rental #${rentalId}`)) {
            setPendingRentalId(rentalId);
            try {
                await API.deleteRental(rentalId);
                await getRentals(currentPage, RENTALS_ADMIN_PER_PAGE, id, email);
                toast.success('The rental deleted successfully');
            } catch (error) {
                toast.error(error.message);
            } finally {
                setPendingRentalId(null);
            }
        }
    };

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
                <Paper
                    variant="outlined"
                    sx={{
                        p: 2,
                        width: { xs: '100%', md: 240 },
                        flexShrink: 0,
                        borderRadius: 1,
                    }}
                >
                    <Typography
                        variant="subtitle1"
                        sx={{ mb: 2, fontWeight: 700 }}
                    >
                        Filters
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <TextField
                            label="Id"
                            variant="outlined"
                            size="small"
                            type="number"
                            fullWidth
                            value={id}
                            onChange={(event) => {
                                dispatch(setRentalId(event.target.value));
                                setPage(1);
                            }}
                        />
                        <TextField
                            label="User email"
                            variant="outlined"
                            size="small"
                            type="email"
                            fullWidth
                            value={email}
                            onChange={(event) => {
                                dispatch(setRentalEmail(event.target.value));
                                setPage(1);
                            }}
                        />
                    </Box>
                </Paper>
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
                        <Grid
                            container
                            spacing={2}
                        >
                            {RENTAL_SKELETON_KEYS.map((skeletonKey) => (
                                <Grid
                                    size={{ xs: 12, sm: 6, md: 4 }}
                                    key={`rental-skeleton-${skeletonKey}`}
                                >
                                    <Skeleton
                                        variant="rectangular"
                                        width="100%"
                                        height={140}
                                    />
                                </Grid>
                            ))}
                        </Grid>
                    ) : rentals.length === 0 && !error ? (
                        <NotFound
                            heading={'No rentals found'}
                            text={'Try changing the search query or create a new rental.'}
                        />
                    ) : rentals.length === 0 ? null : (
                        <Stack spacing={2.5}>
                            {rentals.map((rental) => (
                                <Box
                                    key={rental.id}
                                    component="article"
                                    sx={{
                                        display: 'grid',
                                        gridTemplateColumns: {
                                            xs: '1fr',
                                            lg: 'minmax(0, 1fr) 248px',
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
                                                <Select
                                                    size="small"
                                                    value={rental.status || 'pending'}
                                                    onChange={(event) =>
                                                        handleUpdateRentalStatus(rental.id, event.target.value)
                                                    }
                                                    inputProps={{ 'aria-label': `Booking ${rental.id} status` }}
                                                    sx={{ minWidth: 140, textTransform: 'capitalize' }}
                                                >
                                                    {RENTAL_STATUSES.map((status) => (
                                                        <MenuItem
                                                            key={status}
                                                            value={status}
                                                            sx={{ textTransform: 'capitalize' }}
                                                        >
                                                            {status}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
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
                                            minHeight: { xs: 280, lg: 'auto' },
                                            display: 'flex',
                                            flexDirection: 'column',
                                            justifyContent: 'space-between',
                                            alignItems: 'stretch',
                                            borderLeft: { xs: 0, lg: '1px solid' },
                                            borderTop: { xs: '1px solid', lg: 0 },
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
                                                    <Select
                                                        size="small"
                                                        value={rental.paymentStatus || ''}
                                                        onChange={(event) =>
                                                            handleUpdatePaymentStatus(rental.id, event.target.value)
                                                        }
                                                        inputProps={{
                                                            'aria-label': `Booking ${rental.id} payment status`,
                                                        }}
                                                        disabled={!rental.paymentStatus}
                                                        displayEmpty
                                                        sx={{ minWidth: 130, textTransform: 'capitalize' }}
                                                    >
                                                        {!rental.paymentStatus && <MenuItem value="">Unknown</MenuItem>}
                                                        {PAYMENT_STATUSES.map((status) => (
                                                            <MenuItem
                                                                key={status}
                                                                value={status}
                                                                sx={{ textTransform: 'capitalize' }}
                                                            >
                                                                {status}
                                                            </MenuItem>
                                                        ))}
                                                    </Select>
                                                </Stack>
                                            </Stack>
                                        </Box>
                                        <Stack
                                            direction="row"
                                            sx={{
                                                width: '100%',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                gap: 1.5,
                                            }}
                                        >
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ mt: 2, minWidth: 0 }}
                                            >
                                                Booked on {formatDate(rental.createdAt)}
                                            </Typography>
                                            <Tooltip title="Delete rental">
                                                <span>
                                                    <IconButton
                                                        color="error"
                                                        aria-label={`Delete ${rental.id}`}
                                                        disabled={pendingRentalId === rental.id}
                                                        onClick={(event) => {
                                                            event.stopPropagation();
                                                            handleDelete(rental.id);
                                                        }}
                                                    >
                                                        <DeleteOutlinedIcon />
                                                    </IconButton>
                                                </span>
                                            </Tooltip>
                                        </Stack>
                                    </Box>
                                </Box>
                            ))}
                        </Stack>
                    )}
                    {total > RENTALS_ADMIN_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={page}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label={'Rentals pagination'}
                        />
                    )}
                </Box>
            </Box>
        </Box>
    );
}

export default BookingsPage;
