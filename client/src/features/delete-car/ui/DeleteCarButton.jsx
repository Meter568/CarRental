import { useState } from 'react';
import toast from 'react-hot-toast';
import { IconButton, Tooltip } from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import * as API from '../../../shared/api';

function DeleteCarButton({ car, onUpdated }) {
    const [pendingCarId, setPendingCarId] = useState(null);

    const handleDelete = async (car) => {
        if (window.confirm(`Delete ${car.brand} ${car.model}`)) {
            setPendingCarId(car.id);
            try {
                await API.deleteCar(car.id);
                await onUpdated();
                toast.success('The car deleted successfully');
            } catch (error) {
                toast.error(error?.message || 'Failed to delete car');
            } finally {
                setPendingCarId(null);
            }
        }
    };

    return (
        <Tooltip title="Delete car">
            <span>
                <IconButton
                    color="error"
                    aria-label={`Delete ${car.brand} ${car.model}`}
                    disabled={pendingCarId === car.id}
                    onClick={(event) => {
                        event.stopPropagation();
                        handleDelete(car);
                    }}
                >
                    <DeleteOutlinedIcon />
                </IconButton>
            </span>
        </Tooltip>
    );
}

export default DeleteCarButton;
