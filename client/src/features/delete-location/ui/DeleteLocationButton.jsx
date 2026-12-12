import { useState } from 'react';
import toast from 'react-hot-toast';
import { IconButton, Tooltip } from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import * as API from '../../../shared/api';

function DeleteLocationButton({ location, onUpdated }) {
    const [pendingLocationId, setPendingLocationId] = useState(null);

    const handleDelete = async (location) => {
        if (window.confirm(`Delete ${location.city} ${location.street} ${location.buildingNumber}`)) {
            setPendingLocationId(location.id);
            try {
                await API.deleteLocation(location.id);
                await onUpdated();
                toast.success('The location deleted successfully');
            } catch (error) {
                toast.error(error.message);
            } finally {
                setPendingLocationId(null);
            }
        }
    };
    return (
        <Tooltip title="Delete location">
            <span>
                <IconButton
                    color="error"
                    aria-label={`Delete ${location.city} ${location.street} ${location.buildingNumber}`}
                    disabled={pendingLocationId === location.id}
                    onClick={(event) => {
                        event.stopPropagation();
                        handleDelete(location);
                    }}
                >
                    <DeleteOutlinedIcon />
                </IconButton>
            </span>
        </Tooltip>
    );
}

export default DeleteLocationButton;
