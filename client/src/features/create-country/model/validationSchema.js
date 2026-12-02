import * as yup from 'yup';

export const countrySchema = yup.object({
    title: yup
        .string()
        .min(3, 'Country name must be at least 3 characters long.')
        .max(52, 'Country name cannot exceed 56 characters.')
        .required('Title is required!'),
});
