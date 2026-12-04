import * as yup from 'yup';

export const brandSchema = yup.object({
    title: yup
        .string()
        .min(3, 'Brand name must be at least 3 characters long.')
        .max(52, 'Brand name cannot exceed 56 characters.')
        .required('Title is required!'),
    countryId: yup.string().required('Country is required!'),
});
