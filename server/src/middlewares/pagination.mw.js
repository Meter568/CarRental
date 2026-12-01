const PAGINATION_SCHEMA = require('../utils/schemas/paginationSchema');

module.exports = async function paginate(req, res, next) {
    const { page, result } = req.query;

    const defaultPagination = {
        limit: 5,
        offset: 0,
    };

    const pagination = {
        limit: Number(result),
        offset: (Number(page) - 1) * Number(result),
    };

    try {
        if (await PAGINATION_SCHEMA.isValid(pagination)) {
            req.pagination = pagination;
        } else {
            req.pagination = defaultPagination;
        }
        return next();
    } catch (error) {
        return next(error);
    }
};
