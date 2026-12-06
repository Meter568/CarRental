import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { Header } from '../../widgets/Header';
import { Footer } from '../../widgets/Footer';

function MainLayount() {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Header />
            <Box
                component="main"
                sx={{
                    flex: 1,
                    paddingInline: { xs: 0, sm: 3, md: '50px' },
                }}
            >
                <Outlet />
            </Box>
            <Footer />
        </Box>
    );
}

export default MainLayount;
