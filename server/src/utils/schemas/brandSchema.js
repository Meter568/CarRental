const yup = require('yup');

module.exports = yup.object().shape({
    title: yup.string().required('Title is required!'),
    countryId: yup.number().required('Country id is required!'),
});
