import { useState } from 'react';
import toast from 'react-hot-toast';
import { IconButton, Tooltip } from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import * as API from '../../../shared/api';

function DeleteTransmissionButton({ transmission, onUpdated }) {
    const [pendingTransmissionId, setPendingTransmissionId] = useState(null);

    const handleDelete = async (transmission) => {
        if (window.confirm(`Delete ${transmission.title}`)) {
            setPendingTransmissionId(transmission.id);
            try {
                await API.deleteTransmission(transmission.id);
                await onUpdated();
                toast.success('The transmission deleted successfully');
            } catch (error) {
                toast.error(error.response.data);
            } finally {
                setPendingTransmissionId(null);
            }
        }
    };

    return (
        <Tooltip title="Delete transmission">
            <span>
                <IconButton
                    color="error"
                    aria-label={`Delete ${transmission.title}`}
                    disabled={pendingTransmissionId === transmission.id}
                    onClick={(event) => {
                        event.stopPropagation();
                        handleDelete(transmission);
                    }}
                >
                    <DeleteOutlinedIcon />
                </IconButton>
            </span>
        </Tooltip>
    );
}

export default DeleteTransmissionButton;
