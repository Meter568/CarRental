import * as yup from 'yup';

export const profileSchema = yup.object({
    fullName: yup.string().required('Full name is required!'),
    phone: yup.string().required('Phone is required!'),
    age: yup.number().integer('Age must be a whole number!').min(0, 'Age cannot be negative!').required('Age is required!'),
    sex: yup.string().oneOf(['male', 'female', 'other'], 'Invalid role selected').required(),
});
