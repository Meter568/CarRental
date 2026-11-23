module.exports = (schema) => {
    return async (req, res, next) => {
        const { body } = req;
        try {
            const validatedObject = await schema.validate(body, { abortEarly: false });
            req.body = validatedObject;
            next();
        } catch (error) {
            next(error);
        }
    };
};
