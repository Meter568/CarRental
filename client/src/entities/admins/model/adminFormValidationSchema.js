import * as yup from 'yup';

const getAdminSchema = ({ passwordRequired = false } = {}) =>
    yup.object({
        fullName: yup.string().required('Full name is required!'),
        email: yup.string().email('Invalid email format!').required('Email is required!'),
        phone: yup.string().required('Phone is required!'),
        age: yup
            .number()
            .min(1, 'Age must be at least 1')
            .max(120, 'Age must be 120 or less')
            .required('Age is required!'),
        sex: yup.string().oneOf(['male', 'female', 'other'], 'Invalid role selected').required(),
        password: passwordRequired ? yup.string().required() : yup.string().optional(),
    });

export const createAdminSchema = getAdminSchema({ passwordRequired: true });
export const editAdminSchema = getAdminSchema();
