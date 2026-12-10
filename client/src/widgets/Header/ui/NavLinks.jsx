import { NavLink } from 'react-router-dom';
import { Box, Link as MuiLink } from '@mui/material';

function NavLinks({ navLinkSx }) {
    return (
        <Box
            component="nav"
            aria-label="Main navigation"
            sx={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
                display: { xs: 'none', sm: 'flex' },
                flexDirection: 'row',
                gap: { xs: '14px', sm: '36px' },
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <MuiLink
                component={NavLink}
                to="/"
                end
                sx={navLinkSx}
            >
                Home
            </MuiLink>
            <MuiLink
                component={NavLink}
                to="/cars"
                sx={navLinkSx}
            >
                Cars
            </MuiLink>
            <MuiLink
                component={NavLink}
                to="/about"
                sx={navLinkSx}
            >
                About Us
            </MuiLink>
        </Box>
    );
}

export default NavLinks;
