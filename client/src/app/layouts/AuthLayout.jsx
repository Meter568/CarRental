import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

function AuthLayout() {
    return (
        <Box
            component="main"
            sx={{
                display: 'flex',
                width: '100%',
                height: '100vh',
                bgcolor: 'background.default',
            }}
        >
            <Box
                component="img"
                src="/images/image-auth.png"
                width="100%"
                height="100%"
                alt="Car"
                sx={{ objectFit: 'cover', opacity: 0.82, display: { xs: 'none', md: 'block' } }}
            />
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flex: '1 1 70%',
                    height: '100%',
                    p: { xs: 3, sm: 5, md: 7 },
                }}
            >
                <Outlet />
            </Box>
        </Box>
    );
}

export default AuthLayout;
