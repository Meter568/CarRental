import * as yup from 'yup';

export const createRentalSchema = (nextRentalDate) =>
    yup.object({
        pickUpDate: yup
            .date()
            .transform((value, originalValue) => (originalValue === '' ? undefined : value))
            .typeError('Enter a valid pickup date')
            .required('Pickup date is required'),
        returnDate: yup
            .date()
            .transform((value, originalValue) => (originalValue === '' ? undefined : value))
            .typeError('Enter a valid return date')
            .required('Return date is required')
            .test('after-pickup', 'Return date must be after pickup date', function (returnDate) {
                const { pickUpDate } = this.parent;

                if (!returnDate || !pickUpDate || Number.isNaN(pickUpDate.getTime())) {
                    return true;
                }

                return returnDate.getTime() > pickUpDate.getTime();
            })
            .test('before-next-rental', 'Return date must be before the next rental starts', function (returnDate) {
                if (!nextRentalDate || !returnDate || Number.isNaN(returnDate.getTime())) {
                    return true;
                }

                const nextRentalTime = Date.parse(`${nextRentalDate}T00:00:00.000Z`);

                return Number.isFinite(nextRentalTime) && returnDate.getTime() < nextRentalTime;
            }),
        locationId: yup
            .number()
            .transform((value, originalValue) => (originalValue === '' ? undefined : value))
            .typeError('Select a pickup location')
            .integer('Select a valid pickup location')
            .positive('Select a valid pickup location')
            .required('Pickup location is required'),
        paymentMethod: yup
            .string()
            .transform((value, originalValue) => (originalValue === '' ? undefined : value))
            .oneOf(['cash', 'card'], 'Choose cash or card')
            .required('Payment method is required'),
    });

export const rentalSchema = createRentalSchema();
