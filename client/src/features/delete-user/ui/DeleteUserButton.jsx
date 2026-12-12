import toast from 'react-hot-toast';
import { IconButton, Tooltip } from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import * as API from '../../../shared/api';

function DeleteUserButton({ user, pendingUserId, setPendingUserId, onUpdated }) {
    const handleDelete = async (user) => {
        if (window.confirm(`Delete ${user.fullName}?`)) {
            setPendingUserId(user.id);
            try {
                await API.deleteUser(user.id);
                await onUpdated();
                toast.success('User deleted successfully');
            } catch (error) {
                toast.error(error.message || 'Could not delete admin');
            } finally {
                setPendingUserId(null);
            }
        }
    };

    return (
        <Tooltip title="Delete user">
            <span>
                <IconButton
                    color="error"
                    aria-label={`Delete ${user.fullName}`}
                    disabled={pendingUserId === user.id}
                    onClick={(event) => {
                        event.stopPropagation();
                        handleDelete(user);
                    }}
                >
                    <DeleteOutlinedIcon />
                </IconButton>
            </span>
        </Tooltip>
    );
}

export default DeleteUserButton;
