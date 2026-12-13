import { Box, Typography } from '@mui/material';
import { ResetPasswordForm } from '../../../features/reset-password';

function ResetPasswordPage() {
    return (
        <Box sx={{ maxWidth: '450px', width: '100%' }}>
            <Typography
                variant="h4"
                component="h4"
                align="center"
                sx={{ mb: '30px' }}
            >
                Reset password
            </Typography>
            <ResetPasswordForm />
        </Box>
    );
}

export default ResetPasswordPage;
