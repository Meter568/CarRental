import * as yup from 'yup';

export const registerSchema = yup.object({
    fullName: yup.string().required('Full name is required!'),
    email: yup.string().email('Invalid email format!').required('Email is required!'),
    password: yup.string().required('Password is required!'),
    confirmPassword: yup
        .string()
        .required('Please confirm your password')
        .oneOf([yup.ref('password')], 'Passwords must match'),
});
