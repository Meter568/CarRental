import { Box, Typography } from '@mui/material';

import RegisterForm from '../../../features/register/ui/RegisterForm';

function RegisterPage() {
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
                Sign up
            </Typography>
            <RegisterForm />
        </Box>
    );
}

export default RegisterPage;
