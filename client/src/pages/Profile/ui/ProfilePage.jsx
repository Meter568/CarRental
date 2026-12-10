import { Box, Typography } from '@mui/material';
import { ProfileForm } from '../../../features/edit-profile';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';

function ProfilePage() {
    const navigate = useNavigate();
    const { isAuthenticated, isInitializing } = useSelector((state) => state.userData);

    useEffect(() => {
        if (!isInitializing && !isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, isInitializing, navigate]);

    return (
        <Box
            sx={{
                width: '100%',
                maxWidth: 960,
                mx: 'auto',
                mt: { xs: '76px', sm: '90px' },
                py: { xs: 4, md: 7 },
            }}
        >
            <Box sx={{ mb: 3.5 }}>
                <Typography
                    variant="overline"
                    sx={{ color: '#318b49', fontWeight: 700 }}
                >
                    ACCOUNT SETTINGS
                </Typography>
                <Typography
                    variant="h4"
                    sx={{ color: '#081627', fontWeight: 700, mt: 0.5 }}
                >
                    Your profile
                </Typography>
                <Typography
                    variant="body1"
                    sx={{ color: '#6b7771', mt: 1 }}
                >
                    Manage your personal information and profile photo.
                </Typography>
            </Box>
            <Box
                sx={{
                    width: '100%',
                    p: { xs: 2, sm: 3.5, md: 4.5 },
                    border: '1px solid #e3eae5',
                    borderRadius: '8px',
                    bgcolor: '#fff',
                    boxShadow: '0 12px 36px rgba(8, 22, 39, 0.06)',
                }}
            >
                <ProfileForm />
            </Box>
        </Box>
    );
}

export default ProfilePage;
