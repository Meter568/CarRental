import { Box, Typography } from '@mui/material';

function Rentaled({ rentedUntil }) {
    const formattedDate = rentedUntil ? rentedUntil.split('-').reverse().join('.') : null;

    return (
        <Box
            sx={{
                width: { xs: '100%', md: 300 },
                flexShrink: 0,
                alignSelf: { xs: 'stretch', md: 'flex-start' },
                mt: { md: 1 },
                p: 3,
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                bgcolor: '#f5f7fa',
            }}
        >
            <Typography
                variant="overline"
                color="warning.dark"
            >
                Unavailable
            </Typography>
            <Typography
                variant="h6"
                component="h2"
                sx={{ mt: 0.5, mb: 1 }}
            >
                Already rented
            </Typography>
            <Typography
                variant="body2"
                color="text.secondary"
            >
                This car will be available from {formattedDate}.
            </Typography>
        </Box>
    );
}

export default Rentaled;
