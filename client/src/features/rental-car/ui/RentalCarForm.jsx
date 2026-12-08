import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Formik } from 'formik';
import {
    Box,
    Button,
    Divider,
    FormControl,
    FormHelperText,
    InputLabel,
    MenuItem,
    Select,
    Stack,
    TextField,
    Typography,
} from '@mui/material';

import { initialValues } from '../model/initialValues';
import { createRentalSchema } from '../model/validationSchema';
import { getLocationsForSelectThunk } from '../../../entities/locations/model/locationSlice';
import { createRental } from '../../../shared/api';
import { useNavigate } from 'react-router-dom';

function getLocalDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function addDaysToDate(dateString, days) {
    const date = new Date(`${dateString}T00:00:00.000Z`);
    date.setUTCDate(date.getUTCDate() + days);

    return date.toISOString().slice(0, 10);
}

function RentalCarForm({ car }) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { locations, isFetching, error } = useSelector((state) => state.locationsData);

    useEffect(() => {
        dispatch(getLocationsForSelectThunk());
    }, [dispatch]);

    const handleSubmit = async (values, { resetForm, setSubmitting }) => {
        if (values.paymentMethod !== 'cash') {
            toast.error('Card payment is not implemented yet.');
            return;
        }
        setSubmitting(true);
        try {
            const pickupTime = Date.parse(`${values.pickUpDate}T00:00:00Z`);
            const returnTime = Date.parse(`${values.returnDate}T00:00:00Z`);
            const rentalDays =
                Number.isFinite(pickupTime) && Number.isFinite(returnTime) && returnTime > pickupTime
                    ? (returnTime - pickupTime) / 86400000
                    : 0;
            const totalAmount = Number((rentalDays * Number(car.pricePerDay)).toFixed(2));

            await createRental({
                carId: car.id,
                locationId: Number(values.locationId),
                pickUpDate: values.pickUpDate,
                returnDate: values.returnDate,
                paymentMethod: values.paymentMethod,
                totalAmount,
            });
            toast.success('Your cash rental has been created.');
            resetForm();
            navigate('/my-bookings');
        } catch (requestError) {
            toast.error(requestError.response?.data?.message || 'Failed to create rental.');
        } finally {
            setSubmitting(false);
        }
    };

    const renderForm = ({ values, handleChange, handleBlur, errors, touched, isSubmitting }) => {
        const pickupTime = Date.parse(`${values.pickUpDate}T00:00:00Z`);
        const returnTime = Date.parse(`${values.returnDate}T00:00:00Z`);

        const rentalDays =
            Number.isFinite(pickupTime) && Number.isFinite(returnTime) && returnTime > pickupTime
                ? (returnTime - pickupTime) / 86400000
                : 0;

        const totalPrice = rentalDays * Number(car.pricePerDay);

        const todayDate = getLocalDateString();
        
        const maxRentalDate = car.nextRentalDate ? addDaysToDate(car.nextRentalDate, -1) : undefined;
        const minReturnDate = values.pickUpDate ? addDaysToDate(values.pickUpDate, 1) : addDaysToDate(todayDate, 1);

        return (
            <Box
                sx={{
                    width: { xs: '100%', md: 380 },
                    flexShrink: 0,
                    alignSelf: { xs: 'stretch', md: 'flex-start' },
                    p: { xs: 2.5, md: 3 },
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                    bgcolor: 'background.paper',
                    boxShadow: '0 8px 24px rgba(8, 22, 39, 0.08)',
                }}
            >
                <Stack spacing={2.25}>
                    <Box>
                        <Typography
                            variant="overline"
                            color="success.dark"
                        >
                            Your rental
                        </Typography>
                        <Typography
                            variant="h6"
                            component="h2"
                            sx={{ fontWeight: 700, lineHeight: 1.25 }}
                        >
                            {car.brand} {car.model}
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: 700 }}
                        >
                            ${car.pricePerDay}
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            per day
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            {rentalDays > 0 ? `Total for ${rentalDays} ${rentalDays === 1 ? 'day' : 'days'}` : 'Total'}
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{ fontWeight: 700 }}
                        >
                            {rentalDays > 0 ? `$${totalPrice}` : 'Select dates'}
                        </Typography>
                    </Box>
                    <Divider />
                    <Form>
                        <Stack spacing={2}>
                            <TextField
                                fullWidth
                                required
                                type="date"
                                label="Pickup date"
                                name="pickUpDate"
                                value={values.pickUpDate}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={Boolean(touched.pickUpDate && errors.pickUpDate)}
                                helperText={touched.pickUpDate && errors.pickUpDate ? errors.pickUpDate : ''}
                                slotProps={{
                                    inputLabel: { shrink: true },
                                    htmlInput: {
                                        min: todayDate,
                                        ...(maxRentalDate ? { max: maxRentalDate } : {}),
                                    },
                                }}
                            />
                            <TextField
                                fullWidth
                                required
                                type="date"
                                label="Return date"
                                name="returnDate"
                                value={values.returnDate}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={Boolean(touched.returnDate && errors.returnDate)}
                                helperText={touched.returnDate && errors.returnDate ? errors.returnDate : ''}
                                slotProps={{
                                    inputLabel: { shrink: true },
                                    htmlInput: {
                                        min: minReturnDate,
                                        ...(maxRentalDate ? { max: maxRentalDate } : {}),
                                    },
                                }}
                            />
                            <FormControl
                                fullWidth
                                required
                                error={Boolean(touched.locationId && errors.locationId)}
                                disabled={isFetching || locations.length === 0}
                            >
                                <InputLabel id="rental-location-label">Pickup location</InputLabel>
                                <Select
                                    labelId="rental-location-label"
                                    id="rental-location"
                                    name="locationId"
                                    value={values.locationId}
                                    label="Pickup location"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                >
                                    {locations.map((location) => (
                                        <MenuItem
                                            key={location.id}
                                            value={String(location.id)}
                                        >
                                            {location.city}, {location.street} {location.buildingNumber}
                                        </MenuItem>
                                    ))}
                                </Select>
                                <FormHelperText>
                                    {touched.locationId && errors.locationId
                                        ? errors.locationId
                                        : isFetching
                                          ? 'Loading locations...'
                                          : error || (locations.length === 0 ? 'No locations available' : '')}
                                </FormHelperText>
                            </FormControl>
                            <FormControl
                                fullWidth
                                required
                                error={Boolean(touched.paymentMethod && errors.paymentMethod)}
                            >
                                <InputLabel id="rental-payment-method-label">Payment method</InputLabel>
                                <Select
                                    labelId="rental-payment-method-label"
                                    id="rental-payment-method"
                                    name="paymentMethod"
                                    value={values.paymentMethod}
                                    label="Payment method"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                >
                                    <MenuItem value="cash">Cash</MenuItem>
                                    <MenuItem value="card">Card</MenuItem>
                                </Select>
                                <FormHelperText>
                                    {touched.paymentMethod && errors.paymentMethod ? errors.paymentMethod : ''}
                                </FormHelperText>
                            </FormControl>
                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                disabled={!values.paymentMethod || isSubmitting}
                                sx={{
                                    mt: 0.5,
                                    py: 1.25,
                                    bgcolor: '#35ad55',
                                    color: '#081627',
                                    fontWeight: 700,
                                    '&:hover': { bgcolor: '#2d984a' },
                                    '&.Mui-disabled': {
                                        bgcolor: 'action.disabledBackground',
                                        color: 'text.disabled',
                                    },
                                }}
                            >
                                {values.paymentMethod === 'cash'
                                    ? 'Rent with cash'
                                    : values.paymentMethod === 'card'
                                      ? 'Continue to Stripe'
                                      : 'Select payment method'}
                            </Button>
                        </Stack>
                    </Form>
                </Stack>
            </Box>
        );
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={createRentalSchema(car.nextRentalDate)}
            onSubmit={handleSubmit}
        >
            {renderForm}
        </Formik>
    );
}

export default RentalCarForm;
