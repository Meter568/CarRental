import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { MenuItem, Typography } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';

import { logoutUserThunk } from '../../../entities/user';

function MenuItemLogout({ isFetching, onUserMenuClose }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
        onUserMenuClose();
        await dispatch(logoutUserThunk());
        navigate('/');
    };

    return (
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
            <Typography>{isFetching ? 'Logging out...' : 'Logout'}</Typography> <LogoutIcon fontSize="small" />
        </MenuItem>
    );
}

export default MenuItemLogout;
