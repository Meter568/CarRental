import * as yup from 'yup';

export const transmissionSchema = yup.object({
    title: yup
        .string()
        .min(3, 'Transmission name must be at least 3 characters long.')
        .max(52, 'Transmission name cannot exceed 56 characters.')
        .required('Title is required!'),
});
