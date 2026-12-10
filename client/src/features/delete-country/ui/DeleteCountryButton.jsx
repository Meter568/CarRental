import { useState } from 'react';
import toast from 'react-hot-toast';
import { IconButton, Tooltip } from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import * as API from '../../../shared/api';

function DeleteCountryButton({ country, onUpdated }) {
    const [pendingCountryId, setPendingCountryId] = useState(null);

    const handleDelete = async (country) => {
        if (window.confirm(`Delete ${country.title}?`)) {
            setPendingCountryId(country.id);
            try {
                await API.deleteCountry(country.id);
                await onUpdated();
                toast.success('The country deleted successfully');
            } catch (error) {
                toast.error(error.response.data);
            } finally {
                setPendingCountryId(null);
            }
        }
    };

    return (
        <Tooltip title="Delete country">
            <span>
                <IconButton
                    color="error"
                    aria-label={`Delete ${country.title}`}
                    disabled={pendingCountryId === country.id}
                    onClick={(event) => {
                        event.stopPropagation();
                        handleDelete(country);
                    }}
                >
                    <DeleteOutlinedIcon />
                </IconButton>
            </span>
        </Tooltip>
    );
}

export default DeleteCountryButton;
