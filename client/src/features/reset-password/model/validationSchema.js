import * as yup from 'yup';

export const resetPasswordSchema = yup.object({
    email: yup.string().email('Invalid email format!').required('Email is required!'),
    code: yup
        .string()
        .matches(/^\d{6}$/, 'Confirmation code must contain 6 digits')
        .notRequired(),
    password: yup.string().min(2, 'Password must be at least 2 characters').notRequired(),
    confirmPassword: yup
        .string()
        .oneOf([yup.ref('password')], 'Passwords must match')
        .notRequired(),
});
