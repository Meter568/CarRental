import { Box, Link as MuiLink, Dialog, IconButton } from '@mui/material';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import { NavLink } from 'react-router-dom';

function MobileNavigation({ navLinkSx, isOpenMenu, onClose }) {
    return (
        <Dialog
            fullScreen
            open={isOpenMenu}
            onClose={onClose}
            aria-label="Mobile navigation"
            slotProps={{
                paper: {
                    sx: {
                        bgcolor: '#081627',
                        color: '#f5f7fa',
                    },
                },
            }}
        >
            <Box
                sx={{
                    minHeight: '100dvh',
                    display: 'flex',
                    flexDirection: 'column',
                    px: 3,
                    py: 2,
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <IconButton
                        aria-label="Close navigation menu"
                        onClick={onClose}
                        sx={{ color: 'inherit' }}
                    >
                        <CloseOutlinedIcon />
                    </IconButton>
                </Box>
                <Box
                    component="nav"
                    aria-label="Main navigation"
                    sx={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 4,
                    }}
                >
                    {[
                        { label: 'Home', to: '/' },
                        { label: 'Cars', to: '/cars' },
                        { label: 'About Us', to: '/about' },
                    ].map((item) => (
                        <MuiLink
                            key={item.to}
                            component={NavLink}
                            to={item.to}
                            end={item.to === '/'}
                            onClick={onClose}
                            sx={{ ...navLinkSx, fontSize: 28 }}
                        >
                            {item.label}
                        </MuiLink>
                    ))}
                </Box>
            </Box>
        </Dialog>
    );
}

export default MobileNavigation;
