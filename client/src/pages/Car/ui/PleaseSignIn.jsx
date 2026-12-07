import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import LoginOutlinedIcon from '@mui/icons-material/LoginOutlined';

function PleaseSignIn() {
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
                color="success.dark"
            >
                Ready to book?
            </Typography>
            <Typography
                variant="h6"
                component="h2"
                sx={{ mt: 0.5, mb: 1 }}
            >
                Rent this car
            </Typography>
            <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2.5 }}
            >
                Sign in to continue with your rental.
            </Typography>
            <Button
                component={RouterLink}
                to="/signin"
                variant="contained"
                endIcon={<LoginOutlinedIcon />}
                fullWidth
                sx={{
                    bgcolor: '#35ad55',
                    color: '#081627',
                    fontWeight: 700,
                    '&:hover': { bgcolor: '#2d984a' },
                }}
            >
                Sign in
            </Button>
        </Box>
    );
}

export default PleaseSignIn;
