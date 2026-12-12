import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { Checkbox } from '@mui/material';

import { blockUserThunk } from '../../../entities/users';

function BlockUserCheckBox({ user, pendingUserId }) {
    const dispatch = useDispatch();

    const blockUser = async (id, isBlocked) => {
        try {
            dispatch(blockUserThunk({ id, isBlocked }));
            if (isBlocked) {
                toast.success(`The selected user has been blocked.`);
            } else {
                toast.success(`The selected user has been unblocked.`);
            }
        } catch (error) {
            toast.error(error.message || 'Failed to ban the selected user');
        }
    };

    return (
        <Checkbox
            checked={Boolean(user.isBlocked)}
            disabled={pendingUserId === user.id}
            onChange={(event) => blockUser(user.id, event.target.checked)}
        />
    );
}

export default BlockUserCheckBox;
