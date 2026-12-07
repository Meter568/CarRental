import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
    AppBar,
    Box,
    Button,
    Dialog,
    IconButton,
    InputAdornment,
    Link as MuiLink,
    Menu,
    MenuItem,
    TextField,
    Toolbar,
    Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LogoutIcon from '@mui/icons-material/Logout';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';

import { baseUrlStatic } from '../../../shared/config';
import { logoutUserThunk } from '../../../entities/user';

const navLinkSx = {
    color: 'inherit',
    textDecoration: 'none',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    '&:hover': { color: '#35ad55' },
};

function Header() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [userMenuAnchor, setUserMenuAnchor] = useState(null);

    const [isOpenMenu, setIsOpenMenu] = useState(false);

    const { data, isAuthenticated, isFetching } = useSelector((state) => state.userData);

    const handleUserMenuClose = () => setUserMenuAnchor(null);

    const handleLogout = async () => {
        handleUserMenuClose();
        await dispatch(logoutUserThunk());
        navigate('/');
    };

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
                <Box
                    sx={{
                        display: 'flex',
                        width: 'auto',
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: { xs: '8px', sm: '20px' },
                        flexShrink: 0,
                    }}
                >
                    <Box
                        sx={{
                            display: { xs: 'none', sm: 'flex' },
                            flexDirection: 'row',
                            gap: { xs: '8px', sm: '14px' },
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <MuiLink
                            component={RouterLink}
                            to="/"
                            sx={navLinkSx}
                        >
                            Home
                        </MuiLink>
                        <MuiLink
                            component={RouterLink}
                            to="/cars"
                            sx={navLinkSx}
                        >
                            Cars
                        </MuiLink>
                        <MuiLink
                            component={RouterLink}
                            to="/about"
                            sx={navLinkSx}
                        >
                            About Us
                        </MuiLink>
                    </Box>
                    <TextField
                        label="Search cars"
                        variant="outlined"
                        size="small"
                        sx={{
                            display: { xs: 'none', sm: 'block' },
                            width: { xs: 132, sm: 180, md: 220 },
                            '& .MuiInputLabel-root': { color: 'rgba(245,247,250,0.65)' },
                            '& .MuiInputLabel-root.Mui-focused': { color: '#35ad55' },
                            '& .MuiOutlinedInput-root': {
                                color: '#f5f7fa',
                                '& fieldset': { borderColor: 'rgba(245,247,250,0.35)' },
                                '&:hover fieldset': { borderColor: 'rgba(245,247,250,0.7)' },
                                '&.Mui-focused fieldset': { borderColor: '#35ad55' },
                            },
                        }}
                        slotProps={{
                            input: {
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <SearchIcon sx={{ color: '#35ad55' }} />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />
                    {isAuthenticated ? (
                        <>
                            <IconButton
                                aria-label="Open user menu"
                                aria-controls={userMenuAnchor ? 'user-menu' : undefined}
                                aria-haspopup="true"
                                aria-expanded={userMenuAnchor ? 'true' : undefined}
                                onClick={(event) => setUserMenuAnchor(event.currentTarget)}
                                sx={{ p: 0.5 }}
                            >
                                <Box
                                    component="img"
                                    src={`${baseUrlStatic}/users/${data.image}`}
                                    alt={data.fullName}
                                    sx={{
                                        width: 44,
                                        height: 44,
                                        borderRadius: '50%',
                                        objectFit: 'cover',
                                    }}
                                />
                            </IconButton>
                            <Menu
                                id="user-menu"
                                anchorEl={userMenuAnchor}
                                open={Boolean(userMenuAnchor)}
                                onClose={handleUserMenuClose}
                                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                            >
                                <MenuItem
                                    component={RouterLink}
                                    to="/profile"
                                    onClick={handleUserMenuClose}
                                >
                                    Profile
                                </MenuItem>
                                <MenuItem
                                    component={RouterLink}
                                    to="/my-bookings"
                                    onClick={handleUserMenuClose}
                                >
                                    My Bookings
                                </MenuItem>
                                {(data.role === 'admin' || data.role === 'owner') && (
                                    <MenuItem
                                        component={RouterLink}
                                        to="/admin-panel"
                                        onClick={handleUserMenuClose}
                                    >
                                        Admin Panel
                                    </MenuItem>
                                )}
                                <MenuItem
                                    onClick={handleLogout}
                                    disabled={isFetching}
                                    sx={{
                                        color: 'red',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <Typography>{isFetching ? 'Logging out...' : 'Logout'}</Typography>{' '}
                                    <LogoutIcon fontSize="small" />
                                </MenuItem>
                            </Menu>
                        </>
                    ) : (
                        <Button
                            variant="contained"
                            sx={{
                                bgcolor: '#35ad55',
                                color: '#081627',
                                fontWeight: 700,
                                whiteSpace: 'nowrap',
                                '&:hover': { bgcolor: '#2d984a' },
                            }}
                            onClick={() => navigate('/signin')}
                        >
                            Login
                        </Button>
                    )}
                </Box>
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
            <Dialog
                fullScreen
                open={isOpenMenu}
                onClose={() => setIsOpenMenu(false)}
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
                            onClick={() => setIsOpenMenu(false)}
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
                                component={RouterLink}
                                to={item.to}
                                onClick={() => setIsOpenMenu(false)}
                                sx={{ ...navLinkSx, fontSize: 28 }}
                            >
                                {item.label}
                            </MuiLink>
                        ))}
                    </Box>
                </Box>
            </Dialog>
        </AppBar>
    );
}

export default Header;
