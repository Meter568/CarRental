import { useNavigate } from 'react-router-dom';
import { Box, IconButton, Typography } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';

function FooterBrand() {
    const navigate = useNavigate();
    return (
        <Box>
            <Box
                component="img"
                src="/images/logo.png"
                alt="Logo"
                sx={{
                    display: 'block',
                    width: 70,
                    height: 70,
                    objectFit: 'contain',
                    mb: 2,
                    cursor: 'pointer',
                }}
                onClick={() => navigate('/')}
            />
            <Typography sx={{ maxWidth: 360, color: 'rgba(245,247,250,0.72)', lineHeight: 1.7 }}>
                Premium car rental service with a wide selection of luxury and everyday vehicles for all driving needs
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                <IconButton
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    sx={{ color: '#f5f7fa', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                >
                    <FacebookIcon />
                </IconButton>
                <IconButton
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    sx={{ color: '#f5f7fa', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                >
                    <InstagramIcon />
                </IconButton>
                <IconButton
                    href="https://x.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X"
                    sx={{ color: '#f5f7fa', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                >
                    <XIcon />
                </IconButton>
            </Box>
        </Box>
    );
}

export default FooterBrand;
