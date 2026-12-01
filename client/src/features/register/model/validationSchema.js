import * as yup from 'yup';

export const registerSchema = yup.object({
    fullName: yup.string().required('Full name is required!'),
    age: yup.number().required('Age is required!'),
    email: yup.string().email('Invalid email format!').required('Email is required!'),
    phone: yup.string().required('Phone is required!'),
    sex: yup.string().oneOf(['male', 'female', 'helicopter'], 'Invalid role selected').required(),
    password: yup.string().required('Password is required!'),
    confirmPassword: yup
        .string()
        .required('Please confirm your password')
        .oneOf([yup.ref('password')], 'Passwords must match'),
    code: yup
        .string()
        .matches(/^\d{6}$/, 'Confirmation code must contain 6 digits')
        .optional(),
});
