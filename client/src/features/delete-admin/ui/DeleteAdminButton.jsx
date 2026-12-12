import toast from 'react-hot-toast';
import { IconButton, Tooltip } from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import * as API from '../../../shared/api';

function DeleteAdminButton({ admin, pendingAdminId, setPendingAdminId, onUpdated }) {
    const handleDelete = async (admin) => {
        if (window.confirm(`Delete ${admin.fullName}?`)) {
            setPendingAdminId(admin.id);
            try {
                await API.deleteAdmin(admin.id);
                await onUpdated();
                toast.success('Admin deleted successfully');
            } catch (error) {
                toast.error(error.message || 'Could not delete admin');
            } finally {
                setPendingAdminId(null);
            }
        }
    };

    return (
        <Tooltip title="Delete user">
            <span>
                <IconButton
                    color="error"
                    aria-label={`Delete ${admin.fullName}`}
                    disabled={pendingAdminId === admin.id}
                    onClick={(event) => {
                        event.stopPropagation();
                        handleDelete(admin);
                    }}
                >
                    <DeleteOutlinedIcon />
                </IconButton>
            </span>
        </Tooltip>
    );
}

export default DeleteAdminButton;
