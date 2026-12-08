import * as yup from 'yup';

export const locationSchema = yup.object({
    city: yup
        .string()
        .min(3, 'City must be at least 3 characters long.')
        .max(20, 'City cannot exceed 20 characters.')
        .required('City is required!'),
    street: yup
        .string()
        .min(3, 'Street must be at least 3 characters long.')
        .max(64, 'Street cannot exceed 20 characters.')
        .required('Street is required!'),
    buildingNumber: yup.number().integer("Dont't exist negative number").required('Building number is required!'),
});
