import { useState } from 'react';
import toast from 'react-hot-toast';
import { IconButton, Tooltip } from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import * as API from '../../../shared/api';

function DeleteBrandButton({ brand, onUpdated }) {
    const [pendingBrandId, setPendingBrandId] = useState(null);

    const handleDelete = async (brand) => {
        if (window.confirm(`Delete ${brand.title}`)) {
            setPendingBrandId(brand.id);
            try {
                await API.deleteBrand(brand.id);
                await onUpdated();
                toast.success('The brand deleted successfully');
            } catch (error) {
                toast.error(error.message);
            } finally {
                setPendingBrandId(null);
            }
        }
    };

    return (
        <Tooltip title="Delete brand">
            <span>
                <IconButton
                    color="error"
                    aria-label={`Delete ${brand.title}`}
                    disabled={pendingBrandId === brand.id}
                    onClick={(event) => {
                        event.stopPropagation();
                        handleDelete(brand);
                    }}
                >
                    <DeleteOutlinedIcon />
                </IconButton>
            </span>
        </Tooltip>
    );
}

export default DeleteBrandButton;
