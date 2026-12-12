import { Box, Stack, Typography } from '@mui/material';

import { baseUrlStatic } from '../../../shared/config';
import BookingPaymentDetails from './BookingPaymentDetails';
import { DeleteBookingButton } from '../../../features/delete-booking';
import { UpdateStatusRental } from '../../../features/update-status-rental';

const RENTAL_STATUSES = ['pending', 'confirmed', 'active', 'completed', 'cancelled'];

const formatDate = (value) => {
    if (!value) return '';
    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date(value));
};

function BookingsCard({ rental, handleUpdated }) {
    return (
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
                        <UpdateStatusRental
                            rentalId={rental.id}
                            value={rental.status || 'pending'}
                            options={RENTAL_STATUSES}
                            ariaLabel={`Booking ${rental.id} status`}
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
                    <Box sx={{ mt: 2 }}>
                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            Renter email
                        </Typography>
                        <Typography
                            variant="body2"
                            fontWeight={600}
                            sx={{ overflowWrap: 'anywhere' }}
                        >
                            {rental.renterEmail || 'Not specified'}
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
                <BookingPaymentDetails rental={rental} />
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
                    <DeleteBookingButton
                        rental={rental}
                        onUpdated={handleUpdated}
                    />
                </Stack>
            </Box>
        </Box>
    );
}

export default BookingsCard;
