import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { AppBar, Box, Button, InputAdornment, Link as MuiLink, TextField, Toolbar } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useDispatch, useSelector } from 'react-redux';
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

    const { data, isAuthenticated, isFetching } = useSelector((state) => state.userData);

    const handleLogout = async () => {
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
                    src="./images/logo.png"
                    alt="Logo"
                    sx={{
                        width: { xs: 56, sm: 70 },
                        height: { xs: 56, sm: 70 },
                        objectFit: 'contain',
                        flexShrink: 0,
                        mr: 'auto',
                    }}
                />
                <Box
                    sx={{
                        display: 'flex',
                        width: { xs: '100%', sm: 'auto' },
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: { xs: 'space-between', sm: 'initial' },
                        gap: { xs: '8px', sm: '20px' },
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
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
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box
                                component="img"
                                src={`${baseUrlStatic}/users/${data.image}`}
                                alt={data.fullName}
                                sx={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }}
                            />
                            <Button
                                variant="contained"
                                disabled={isFetching}
                                sx={{
                                    bgcolor: '#35ad55',
                                    color: '#081627',
                                    fontWeight: 700,
                                    whiteSpace: 'nowrap',
                                    '&:hover': { bgcolor: '#2d984a' },
                                }}
                                onClick={handleLogout}
                            >
                                {isFetching ? 'Logout...' : 'Logout'}
                            </Button>
                        </Box>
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
            </Toolbar>
        </AppBar>
    );
}

export default Header;
