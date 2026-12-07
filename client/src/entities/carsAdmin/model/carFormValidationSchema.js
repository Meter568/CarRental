import * as yup from 'yup';

export const carSchema = yup.object({
    brandId: yup
        .number()
        .transform((value, originalValue) => (originalValue === '' ? undefined : value))
        .typeError('Brand must be selected.')
        .integer('Brand must be selected.')
        .min(1, 'Brand must be selected.')
        .required('Brand is required.'),
    model: yup
        .string()
        .trim()
        .min(2, 'Model must be at least 2 characters long.')
        .max(52, 'Model cannot exceed 52 characters.')
        .required('Model is required.'),
    typeId: yup
        .number()
        .transform((value, originalValue) => (originalValue === '' ? undefined : value))
        .typeError('Type must be selected.')
        .integer('Type must be selected.')
        .min(1, 'Type must be selected.')
        .required('Type is required.'),
    engineId: yup
        .number()
        .transform((value, originalValue) => (originalValue === '' ? undefined : value))
        .typeError('Engine must be selected.')
        .integer('Engine must be selected.')
        .min(1, 'Engine must be selected.')
        .required('Engine is required.'),
    transmissionId: yup
        .number()
        .transform((value, originalValue) => (originalValue === '' ? undefined : value))
        .typeError('Transmission must be selected.')
        .integer('Transmission must be selected.')
        .min(1, 'Transmission must be selected.')
        .required('Transmission is required.'),
    year: yup
        .number()
        .transform((value, originalValue) => (originalValue === '' ? undefined : value))
        .typeError('Year must be a number.')
        .integer('Year must be a whole number.')
        .min(1886, 'Year must be 1886 or later.')
        .max(new Date().getFullYear() + 1, 'Year cannot be more than one year in the future.')
        .required('Year is required.'),
    color: yup.string().trim().max(100, 'Color cannot exceed 100 characters.').required('Color is required.'),
    seats: yup
        .number()
        .transform((value, originalValue) => (originalValue === '' ? undefined : value))
        .typeError('Seats must be a number.')
        .integer('Seats must be a whole number.')
        .min(1, 'A car must have at least 1 seat.')
        .max(99, 'Seats cannot exceed 99.')
        .required('Seats are required.'),
    vin: yup
        .string()
        .trim()
        .length(17, 'VIN must be exactly 17 characters long.')
        .matches(/^[A-HJ-NPR-Z0-9]{17}$/i, 'VIN can contain letters and numbers, except I, O and Q.')
        .required('VIN is required.'),
    licensePlate: yup
        .string()
        .trim()
        .max(20, 'License plate cannot exceed 20 characters.')
        .required('License plate is required.'),
    pricePerDay: yup
        .number()
        .transform((value, originalValue) => (originalValue === '' ? undefined : value))
        .typeError('Price must be a number.')
        .moreThan(0, 'Price must be greater than 0.')
        .required('Price per day is required.'),
    description: yup.string().max(5000, 'Description cannot exceed 5000 characters.'),
});
