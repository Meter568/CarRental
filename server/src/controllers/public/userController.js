const createHttpError = require('http-errors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const { User, sequelize } = require('../../db/models');

const generateJWT = (user, refreshTokenIssuedAt) => {
    const payload = {
        id: user.id,
        name: user.fullName,
        role: user.role,
    };

    const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET, { expiresIn: process.env.JWT_ACCESS_EXPIRES });

    const refreshTokenPayload = { id: user.id };
    if (refreshTokenIssuedAt !== undefined) {
        refreshTokenPayload.iat = refreshTokenIssuedAt;
    }

    const refreshToken = jwt.sign(refreshTokenPayload, process.env.JWT_REFRESH_SECRET, {
        expiresIn: process.env.JWT_REFRESH_EXPIRES,
    });

    return { accessToken, refreshToken };
};

const setRefreshTokenCookie = (res, refreshToken, maxAge = 1 * 60 * 60 * 1000) => {
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge,
        path: '/api/users',
    });
};

const getPublicUser = (user) => ({
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    image: user.image,
});

class UserController {
    async registration(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const { fullName, email, password } = req.body;

            const candidate = await User.findOne({ where: { email } });

            if (candidate) {
                await t.rollback();
                return next(createHttpError(409, 'User with this email already exists'));
            }

            const hashPassword = await bcrypt.hash(password, 10);

            const user = await User.create({
                fullName,
                email,
                password: hashPassword,
                role: 'user',
                image: 'unknown_logo.png',
            });

            const tokens = generateJWT(user);

            await t.commit();

            setRefreshTokenCookie(res, tokens.refreshToken);

            return res.status(201).send({
                user: getPublicUser(user),
                accessToken: tokens.accessToken,
            });
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body;

            const user = await User.findOne({ where: { email } });

            if (!user) {
                return next(createHttpError(404, 'User not found'));
            }

            if (user.isBlocked) {
                return next(createHttpError(403, 'Your account has been blocked. Please contact support.'));
            }

            const comparePassword = await bcrypt.compare(password, user.password);

            if (!comparePassword) {
                return next(createHttpError(400, 'Incorrect password'));
            }

            const tokens = generateJWT(user);

            setRefreshTokenCookie(res, tokens.refreshToken);

            return res.status(200).send({
                user: getPublicUser(user),
                accessToken: tokens.accessToken,
            });
        } catch (error) {
            next(error);
        }
    }

    async refresh(req, res, next) {
        try {
            const refreshToken = req.cookies.refreshToken;

            if (!refreshToken) {
                return next(createHttpError(401, 'Refresh token not found'));
            }

            const payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
            const user = await User.findByPk(payload.id);

            if (!user || user.isBlocked) {
                return next(createHttpError(403, 'User is unavailable'));
            }

            const tokens = generateJWT(user, payload.iat);

            const remainingLifetime = (payload.exp - Math.floor(Date.now() / 1000)) * 1000;
            setRefreshTokenCookie(res, tokens.refreshToken, remainingLifetime);

            return res.status(200).send({
                user: getPublicUser(user),
                accessToken: tokens.accessToken,
            });
        } catch (error) {
            if (error instanceof jwt.JsonWebTokenError) {
                return next(createHttpError(401, 'Invalid refresh token'));
            }
            next(error);
        }
    }

    async logout(req, res) {
        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/api/users',
        });

        return res.status(204).send();
    }
}

module.exports = new UserController();
