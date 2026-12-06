const createHttpError = require('http-errors');

const { User, sequelize } = require('../../db/models');
const userService = require('../../services/userService');

class UserController {
    async sendRegistrationCode(req, res, next) {
        try {
            const { email } = req.body;
            await userService.sendRegistrationCode(email);
            return res.status(200).send({ sent: true });
        } catch (error) {
            next(error);
        }
    }

    async registration(req, res, next) {
        try {
            const { fullName, age, email, phone, sex, password, code } = req.body;
            const image = req.file?.filename;
            const userData = await userService.registration(fullName, age, email, phone, sex, password, image, code);

            res.cookie('refreshToken', userData.refreshToken, {
                maxAge: 1 * 60 * 60 * 1000,
                httpOnly: true,
            });

            return res.status(201).send(userData);
        } catch (error) {
            next(error);
        }
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const userData = await userService.login(email, password);
            res.cookie('refreshToken', userData.refreshToken, { maxAge: 1 * 60 * 60 * 1000, httpOnly: true });
            return res.status(200).send(userData);
        } catch (error) {
            next(error);
        }
    }

    async refresh(req, res, next) {
        try {
            const { refreshToken } = req.cookies;
            const userData = await userService.refresh(refreshToken);
            res.cookie('refreshToken', userData.refreshToken, { maxAge: 1 * 60 * 60 * 1000, httpOnly: true });
            return res.status(200).send(userData);
        } catch (error) {
            next(error);
        }
    }

    async logout(req, res, next) {
        try {
            const { refreshToken } = req.cookies;
            const token = await userService.logout(refreshToken);
            res.clearCookie('refreshToken');
            return res.status(204).send(token);
        } catch (error) {
            next(error);
        }
    }

    async updateUser(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                params: { id },
                body,
            } = req;
            const filename = req.file?.filename;

            const updatedUser = await userService.updateAuthorizedUser(id, filename, body, t);

            await t.commit();

            const { id: userId, fullName, email, phone, age, sex, image, role } = updatedUser;
            return res.status(200).send({ id: userId, fullName, email, phone, age, sex, image, role });
        } catch (error) {
            if (!t.finished) await t.rollback();
            next(error);
        }
    }

    async getAuthorizedUser(req, res, next) {
        try {
            const user = await User.findByPk(req.params.id);

            if (!user) {
                return next(createHttpError(404, 'User not found!'));
            }

            const { id, fullName, email, phone, age, sex, image, role } = user;
            return res.status(200).send({ id, fullName, email, phone, age, sex, image, role });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new UserController();
