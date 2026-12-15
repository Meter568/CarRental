import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { changeAvailableCarThunk } from '../../../entities/carsAdmin';
import { Checkbox } from '@mui/material';

function ChangeAvailableCarCheckBox({ car, pendingCarId, setPendingCarId }) {
    const dispatch = useDispatch();

    const changeAvailable = async (id, isAvailable) => {
        setPendingCarId(id);
        try {
            const updatedCar = await dispatch(changeAvailableCarThunk({ id, isAvailable })).unwrap();
            if (updatedCar.isAvailable) {
                toast.success('The selected car is now available.');
            } else {
                toast.success('The selected car is now unavailable.');
            }
        } catch (error) {
            toast.error(error.message || 'Failed to change availability of the selected car');
        } finally {
            setPendingCarId(null);
        }
    };

    return (
        <Checkbox
            checked={Boolean(car.isAvailable)}
            disabled={pendingCarId === car.id}
            onClick={(event) => event.stopPropagation()}
            onChange={(event) => changeAvailable(car.id, event.target.checked)}
        />
    );
}

export default ChangeAvailableCarCheckBox;
