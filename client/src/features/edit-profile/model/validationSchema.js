import * as yup from 'yup';

export const profileSchema = yup.object({
    fullName: yup.string().required('Full name is required!'),
    email: yup.string().email('Invalid email format!').required('Email is required!'),
    phone: yup.string().required('Phone is required!'),
    age: yup.number().required('Age is required!'),
    sex: yup.string().oneOf(['male', 'female', 'other'], 'Invalid role selected').required(),
});
