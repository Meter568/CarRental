import { Box, Typography } from '@mui/material';

function NotAvailable() {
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
                borderRadius: 2,
                bgcolor: 'background.paper',
                boxShadow: '0 8px 24px rgba(8, 22, 39, 0.08)',
            }}
        >
            <Typography
                variant="overline"
                color="warning.dark"
                sx={{ fontWeight: 700, letterSpacing: '0.12em' }}
            >
                Temporarily unavailable
            </Typography>
            <Typography
                variant="h6"
                component="h2"
                sx={{ mt: 0.5, mb: 1, fontWeight: 700 }}
            >
                This car cannot be rented
            </Typography>
            <Typography
                variant="body2"
                color="text.secondary"
            >
                It is currently out of service. Please choose another car or check back later.
            </Typography>
        </Box>
    );
}

export default NotAvailable;
