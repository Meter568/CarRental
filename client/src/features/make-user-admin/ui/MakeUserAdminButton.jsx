import toast from 'react-hot-toast';
import { Button } from '@mui/material';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';

import * as API from '../../../shared/api';

function MakeUserAdminButton({ user, pendingUserId, setPendingUserId, onUpdated }) {
    const handleMakeUserAdmin = async (id) => {
        setPendingUserId(id);
        try {
            await API.makeUserAdmin(id);
            await onUpdated();
            toast.success('The selected user was granted the admin role');
        } catch (error) {
            toast.error(error.message || 'Could not grant user');
        } finally {
            setPendingUserId(null);
        }
    };

    return (
        <Button
            size="small"
            startIcon={<AdminPanelSettingsOutlinedIcon />}
            disabled={pendingUserId === user.id}
            onClick={(event) => {
                event.stopPropagation();
                handleMakeUserAdmin(user.id);
            }}
            sx={{ mr: 1 }}
        >
            Make admin
        </Button>
    );
}

export default MakeUserAdminButton;
