import { Box, Chip, Divider, Stack, Typography } from '@mui/material';

import { formatDate } from '../../../shared/lib/formatDate';

const statusPaymentColors = {
    pending: 'warning',
    succeeded: 'success',
    cancelled: 'error',
};

function BookingPaymentDetails({ rental }) {
    return (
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
    );
}

export default BookingPaymentDetails;
