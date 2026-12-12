import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { MenuItem, Select } from '@mui/material';

import { changeRentalStatusThunk } from '../../../entities/rentalsAdmin';

function UpdateStatusRental({
    rentalId,
    value,
    options,
    ariaLabel,
    minWidth = 140,
}) {
    const dispatch = useDispatch();

    const handleChange = async (status) => {
        try {
            await dispatch(
                changeRentalStatusThunk({
                    id: rentalId,
                    body: { status },
                }),
            ).unwrap();
            toast.success('Status updated successfully');
        } catch (error) {
            toast.error(error?.message || 'Failed to update rental status');
        }
    };

    return (
        <Select
            size="small"
            value={value || ''}
            onChange={(event) => handleChange(event.target.value)}
            inputProps={{ 'aria-label': ariaLabel }}
            displayEmpty={false}
            sx={{ minWidth, textTransform: 'capitalize' }}
        >
            {options.map((status) => (
                <MenuItem
                    key={status}
                    value={status}
                    sx={{ textTransform: 'capitalize' }}
                >
                    {status}
                </MenuItem>
            ))}
        </Select>
    );
}

export default UpdateStatusRental;
