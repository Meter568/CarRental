import { Box, Divider, Stack, Typography } from '@mui/material';
import { UpdateStatusPaymentRental } from '../../../features/update-status-payment-rental';

function BookingPaymentDetails({ rental }) {
    return (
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
            <Stack spacing={0.75} sx={{ width: '100%' }}>
                <Stack
                    direction="row"
                    spacing={1}
                    sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                >
                    <Typography variant="caption" color="text.secondary">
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
                    <Typography variant="caption" color="text.secondary">
                        Status
                    </Typography>
                    <UpdateStatusPaymentRental
                        rentalId={rental.id}
                        value={rental.paymentStatus}
                    />
                </Stack>
            </Stack>
        </Box>
    );
}

export default BookingPaymentDetails;
