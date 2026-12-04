const yup = require('yup');

module.exports = yup.object().shape({
    title: yup
        .string()
        .min(3, 'Engine name must be at least 3 characters long.')
        .max(52, 'Engine name cannot exceed 56 characters.')
        .required('Title is required!'),
});
