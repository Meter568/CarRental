import { Box, Typography } from '@mui/material';

import QuickLinks from './QuickLinks';
import Contacts from './Contacts';
import FooterBrand from './FooterBrand';

const currentYear = new Date().getFullYear();

function Footer() {
    return (
        <Box
            component="footer"
            sx={{ bgcolor: '#081627', color: '#f5f7fa' }}
        >
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: '1.4fr 0.8fr 1fr' },
                    gap: { xs: 4, md: 8 },
                    width: '100%',
                    maxWidth: 1700,
                    mx: 'auto',
                    px: { xs: 3, md: 5 },
                    py: { xs: 5, md: 7 },
                }}
            >
                <FooterBrand />
                <QuickLinks />
                <Contacts />
            </Box>
            <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}>
                <Typography
                    align="center"
                    sx={{ py: 2, px: 2, color: 'rgba(245,247,250,0.58)', fontSize: 14 }}
                >
                    © {currentYear} Mike. All rights reserved
                </Typography>
            </Box>
        </Box>
    );
}

export default Footer;
