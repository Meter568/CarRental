const { MulterError } = require('multer');
const { ValidationError: ValidationErrorYup } = require('yup');
const { ValidationError, BaseError } = require('sequelize');

module.exports.multerErrorHandler = (err, req, res, next) => {
    if (err instanceof MulterError) {
        return res.status(422).send({ error: err.message });
    }
    next(err);
};

module.exports.validationErrorHandlerYup = (err, req, res, next) => {
    if (err instanceof ValidationErrorYup) {
        return res.status(422).send({
            errors: [{ title: 'Validation yup error', details: err.errors }],
        });
    }
    next(err);
};

module.exports.dbErrorHandler = (err, req, res, next) => {
    if (err instanceof ValidationError) {
        const messages = err.errors.map((e) => e.message);
        return res.status(422).send({
            errors: [{ title: 'Validation sequelize error', details: messages }],
        });
    }
    if (err instanceof BaseError) {
        return res.status(500).send({ status: 500, message: 'DataBase error' });
    }
    next(err);
};

module.exports.errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return;
    }

    const status = err.status || 500;
    const message = err.message || 'Server Error';

    res.status(status).send([{ status, message }]);
};
