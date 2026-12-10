import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar, Box, IconButton, Toolbar } from '@mui/material';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';

import UserMenu from './UserMenu';
import MobileNavigation from './MobileNavigation';
import NavLinks from './NavLinks';

const navLinkSx = {
    color: 'inherit',
    fontSize: '20px',
    textDecoration: 'none',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    transition: 'color 180ms ease, transform 180ms ease',
    '&:hover': {
        color: '#35ad55',
        transform: 'translateY(-2px)',
    },
    '&.active': {
        color: '#35ad55',
        textDecoration: 'underline',
        textUnderlineOffset: '8px',
        textDecorationThickness: '2px',
    },
};

function Header() {
    const navigate = useNavigate();

    const [isOpenMenu, setIsOpenMenu] = useState(false);

    return (
        <AppBar
            component="header"
            position="fixed"
            elevation={0}
            sx={{
                zIndex: 1100,
                bgcolor: '#081627',
                color: '#f5f7fa',
                borderBottom: '1px solid rgba(255,255,255,0.12)',
            }}
        >
            <Toolbar
                disableGutters
                sx={{
                    display: 'flex',
                    position: 'relative',
                    gap: { xs: '8px', sm: '10px' },
                    paddingBlock: '10px',
                    px: { xs: 2, sm: 3, md: 5 },
                    mx: 'auto',
                    width: '100%',
                    maxWidth: 1700,
                    boxSizing: 'border-box',
                }}
            >
                <Box
                    component="img"
                    src="/images/logo.png"
                    alt="Logo"
                    sx={{
                        width: { xs: 56, sm: 70 },
                        height: { xs: 56, sm: 70 },
                        objectFit: 'contain',
                        flexShrink: 0,
                        mr: 'auto',
                        cursor: 'pointer',
                    }}
                    onClick={() => navigate('/')}
                />
                <NavLinks navLinkSx={navLinkSx} />
                <UserMenu />
                <IconButton
                    aria-label="Open navigation menu"
                    aria-haspopup="dialog"
                    onClick={() => setIsOpenMenu(true)}
                    sx={{
                        display: { xs: 'inline-flex', sm: 'none' },
                        color: 'inherit',
                        p: 1,
                    }}
                >
                    <MenuOutlinedIcon />
                </IconButton>
            </Toolbar>
            <MobileNavigation
                navLinkSx={navLinkSx}
                isOpenMenu={isOpenMenu}
                onClose={() => setIsOpenMenu(false)}
            />
        </AppBar>
    );
}

export default Header;
