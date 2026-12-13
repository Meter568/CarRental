const createHttpError = require('http-errors');
const jwt = require('jsonwebtoken');

const { User } = require('../db/models');

const {
    USER_ROLES: { OWNER, ADMIN },
} = require('../constants');

module.exports = async (req, res, next) => {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith('Bearer ')) {
        return next(createHttpError(401, 'Access token is required'));
    }

    const token = authorization.slice(7).trim();

    try {
        const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

        if (!payload || typeof payload !== 'object' || !payload.id) {
            return next(createHttpError(401, 'Invalid access token'));
        }

        const candidate = await User.findByPk(payload.id, { raw: true });

        if (!candidate) {
            return next(createHttpError(401, 'User not found'));
        }

        if (candidate.role !== ADMIN && candidate.role !== OWNER) {
            return next(createHttpError(403, 'Access only admins'));
        }

        return next();
    } catch {
        next(createHttpError(401, 'Invalid or expired access token'));
    }
};
