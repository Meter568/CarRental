import { useState } from 'react';
import toast from 'react-hot-toast';
import { IconButton, Tooltip } from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import * as API from '../../../shared/api';

function DeleteEngineButton({ engine, onUpdated }) {
    const [pendingEngineId, setPendingEngineId] = useState(null);

    const handleDelete = async (engine) => {
        if (window.confirm(`Delete ${engine.title}`)) {
            setPendingEngineId(engine.id);
            try {
                await API.deleteEngine(engine.id);
                await onUpdated();
                toast.success('The engine deleted successfully');
            } catch (error) {
                toast.error(error.message);
            } finally {
                setPendingEngineId(null);
            }
        }
    };

    return (
        <Tooltip title="Delete engine">
            <span>
                <IconButton
                    color="error"
                    aria-label={`Delete ${engine.title}`}
                    disabled={pendingEngineId === engine.id}
                    onClick={(event) => {
                        event.stopPropagation();
                        handleDelete(engine);
                    }}
                >
                    <DeleteOutlinedIcon />
                </IconButton>
            </span>
        </Tooltip>
    );
}

export default DeleteEngineButton;
