import toast from 'react-hot-toast';
import { Button } from '@mui/material';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';

import * as API from '../../../shared/api';

function MakeAdminUserButton({ admin, pendingAdminId, setPendingAdminId, onUpdated }) {
    const handleMakeAdminUser = async (id) => {
        setPendingAdminId(id);
        try {
            await API.makeAdminUser(id);
            await onUpdated();
            toast.success('The selected admin was granted the user role.');
        } catch (error) {
            toast.error(error.message || 'Could not grant admin');
        } finally {
            setPendingAdminId(null);
        }
    };

    return (
        <Button
            size="small"
            startIcon={<PersonOutlinedIcon />}
            disabled={pendingAdminId === admin.id}
            onClick={(event) => {
                event.stopPropagation();
                handleMakeAdminUser(admin.id);
            }}
            sx={{ mr: 1 }}
        >
            Make user
        </Button>
    );
}

export default MakeAdminUserButton;
