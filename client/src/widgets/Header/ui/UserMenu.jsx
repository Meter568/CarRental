import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Button, IconButton, Menu, MenuItem, Typography } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';

import { baseUrlStatic } from '../../../shared/config';
import { logoutUserThunk } from '../../../entities/user';

function UserMenu() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { data, isAuthenticated, isFetching } = useSelector((state) => state.userData);

    const [userMenuAnchor, setUserMenuAnchor] = useState(null);

    const handleUserMenuClose = () => setUserMenuAnchor(null);

    const handleLogout = async () => {
        handleUserMenuClose();
        await dispatch(logoutUserThunk());
        navigate('/');
    };

    return (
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
                                width: 50,
                                height: 50,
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
    );
}

export default UserMenu;
