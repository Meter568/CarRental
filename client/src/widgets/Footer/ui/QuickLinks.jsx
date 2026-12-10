import { Link as RouterLink } from 'react-router-dom';
import { Box, Typography, Link } from '@mui/material';

function QuickLinks() {
    const quickLinks = [
        { label: 'Home', to: '/' },
        { label: 'Cars', to: '/cars' },
        { label: 'About Us', to: '/about' },
    ];

    return (
        <Box>
            <Typography
                variant="h6"
                sx={{ mb: 2, fontWeight: 700 }}
            >
                Quick Links
            </Typography>
            <Box
                component="nav"
                aria-label="Quick links"
                sx={{ display: 'grid', gap: 1.5 }}
            >
                {quickLinks.map(({ label, to }) => (
                    <Link
                        key={to}
                        component={RouterLink}
                        to={to}
                        underline="none"
                        sx={{
                            width: 'fit-content',
                            color: 'rgba(245,247,250,0.72)',
                            '&:hover': { color: '#35ad55' },
                        }}
                    >
                        {label}
                    </Link>
                ))}
            </Box>
        </Box>
    );
}

export default QuickLinks;
