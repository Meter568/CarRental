import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { Checkbox } from '@mui/material';

import { blockAdminThunk } from '../../../entities/admins';

function BlockAdminCheckBox({ admin, pendingAdminId }) {
    const dispatch = useDispatch();

    const blockAdmin = async (id, isBlocked) => {
        try {
            dispatch(blockAdminThunk({ id, isBlocked }));
            if (isBlocked) {
                toast.success(`The selected admin has been blocked.`);
            } else {
                toast.success(`The selected admin has been unblocked.`);
            }
        } catch (error) {
            toast.error(error.message || 'Failed to ban the selected admin');
        }
    };
    return (
        <Checkbox
            checked={Boolean(admin.isBlocked)}
            disabled={pendingAdminId === admin.id}
            onChange={(event) => blockAdmin(admin.id, event.target.checked)}
        />
    );
}

export default BlockAdminCheckBox;
