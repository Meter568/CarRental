import { Box, Typography } from '@mui/material';
import LoginForm from '../../../features/login/ui/LoginForm';

function LoginPage() {
    return (
        <Box
            sx={{
                maxWidth: '450px',
                width: '100%',
            }}
        >
            <Typography
                variant="h4"
                component="h4"
                align="center"
                sx={{ mb: '30px' }}
            >
                Sign in to your account
            </Typography>
            <LoginForm />
        </Box>
    );
}

export default LoginPage;
