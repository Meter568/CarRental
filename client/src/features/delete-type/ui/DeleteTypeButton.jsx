import { useState } from 'react';
import toast from 'react-hot-toast';
import { IconButton, Tooltip } from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import * as API from '../../../shared/api';

function DeleteTypeButton({ type, onUpdated }) {
    const [pendingTypeId, setPendingTypeId] = useState(null);

    const handleDelete = async (type) => {
        if (window.confirm(`Delete ${type.title}`)) {
            setPendingTypeId(type.id);
            try {
                await API.deleteType(type.id);
                await onUpdated();
                toast.success('The type deleted successfully');
            } catch (error) {
                toast.error(error.response.data);
            } finally {
                setPendingTypeId(null);
            }
        }
    };

    return (
        <Tooltip title="Delete type">
            <span>
                <IconButton
                    color="error"
                    aria-label={`Delete ${type.title}`}
                    disabled={pendingTypeId === type.id}
                    onClick={(event) => {
                        event.stopPropagation();
                        handleDelete(type);
                    }}
                >
                    <DeleteOutlinedIcon />
                </IconButton>
            </span>
        </Tooltip>
    );
}

export default DeleteTypeButton;
