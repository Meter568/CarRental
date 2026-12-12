import { useState } from 'react';
import toast from 'react-hot-toast';
import { IconButton, Tooltip } from '@mui/material';

import * as API from '../../../shared/api';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

function DeleteBookingButton({ rental, onUpdated }) {
    const [pendingRentalId, setPendingRentalId] = useState(null);

    const handleDelete = async (rentalId) => {
        if (window.confirm(`Delete rental #${rentalId}`)) {
            setPendingRentalId(rentalId);
            try {
                await API.deleteRental(rentalId);
                await onUpdated();
                toast.success('The rental deleted successfully');
            } catch (error) {
                toast.error(error.message);
            } finally {
                setPendingRentalId(null);
            }
        }
    };
    return (
        <Tooltip title="Delete rental">
            <span>
                <IconButton
                    color="error"
                    aria-label={`Delete ${rental.id}`}
                    disabled={pendingRentalId === rental.id}
                    onClick={(event) => {
                        event.stopPropagation();
                        handleDelete(rental.id);
                    }}
                >
                    <DeleteOutlinedIcon />
                </IconButton>
            </span>
        </Tooltip>
    );
}

export default DeleteBookingButton;
