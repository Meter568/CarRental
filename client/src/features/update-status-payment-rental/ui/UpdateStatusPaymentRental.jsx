import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { MenuItem, Select } from '@mui/material';

import { changePaymentStatusThunk } from '../../../entities/rentalsAdmin';

const PAYMENT_STATUSES = ['pending', 'succeeded', 'cancelled'];

function UpdateStatusPaymentRental({ rentalId, value }) {
    const dispatch = useDispatch();

    const handleChange = async (status) => {
        try {
            await dispatch(
                changePaymentStatusThunk({
                    id: rentalId,
                    body: { status },
                }),
            ).unwrap();
            toast.success('Payment status updated successfully');
        } catch (error) {
            toast.error(error?.message || 'Failed to update payment status');
        }
    };

    return (
        <Select
            size="small"
            value={value || ''}
            onChange={(event) => handleChange(event.target.value)}
            inputProps={{ 'aria-label': `Booking ${rentalId} payment status` }}
            disabled={!value}
            displayEmpty
            sx={{ minWidth: 130, textTransform: 'capitalize' }}
        >
            {!value && <MenuItem value="">Unknown</MenuItem>}
            {PAYMENT_STATUSES.map((status) => (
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

export default UpdateStatusPaymentRental;
