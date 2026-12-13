import { Box, Chip, Stack, Typography } from '@mui/material';

import { formatDate } from '../../../shared/lib/formatDate';
import { baseUrlStatic } from '../../../shared/config';

const statusColors = {
    pending: 'warning',
    confirmed: 'success',
    active: 'info',
    completed: 'default',
    cancelled: 'error',
};

function BookingDetails({ rental }) {
    return (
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
    );
}

export default BookingDetails;
