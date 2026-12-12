import { Box, Chip, Typography } from '@mui/material';

import { baseUrlStatic } from '../../../shared/config';
import { formatDate } from '../../../shared/lib/formatDate';

function RentalCardDashboard({ rental }) {
    return (
        <Box
            component="article"
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '64px minmax(0, 1fr)', sm: '84px minmax(0, 1fr) auto' },
                alignItems: 'center',
                gap: 2,
                p: 1.5,
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                bgcolor: 'background.paper',
            }}
        >
            <Box
                component="img"
                src={`${baseUrlStatic}/cars/${rental.car?.image}`}
                alt={`${rental.car?.brand ?? ''} ${rental.car?.model ?? ''}`}
                sx={{
                    width: '100%',
                    height: { xs: 64, sm: 84 },
                    objectFit: 'cover',
                    borderRadius: 1.5,
                    bgcolor: 'grey.100',
                }}
            />
            <Box sx={{ minWidth: 0 }}>
                <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 800 }}
                    noWrap
                >
                    {rental.car?.brand} {rental.car?.model}
                </Typography>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    noWrap
                >
                    #{rental.id} · {formatDate(rental.pickUpDate)} — {formatDate(rental.returnDate)}
                </Typography>
                {rental.renterEmail && (
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        noWrap
                        sx={{ display: 'block', mt: 0.25 }}
                    >
                        {rental.renterEmail}
                    </Typography>
                )}
            </Box>
            <Chip
                label={rental.status || 'pending'}
                size="small"
                sx={{
                    gridColumn: { xs: '2', sm: 'auto' },
                    justifySelf: { xs: 'start', sm: 'end' },
                    textTransform: 'capitalize',
                    fontWeight: 700,
                }}
            />
        </Box>
    );
}

export default RentalCardDashboard;
