import { Box } from '@mui/material';
import BookingDetails from './BookingDetails';
import BookingPaymentDetails from './BookingPaymentDetails';

function BookingCard({ rental }) {
    return (
        <Box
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
            <BookingDetails rental={rental} />

            <BookingPaymentDetails rental={rental} />
        </Box>
    );
}

export default BookingCard;
