const createHttpError = require('http-errors');
const bcrypt = require('bcrypt');

const { User, sequelize } = require('../../db/models');

class UserController {
    async getUsers(req, res, next) {
        try {
            const users = await User.findAll({
                where: { role: 'user' },
                attributes: { exclude: ['password'] },
                raw: true,
                order: ['id'],
            });

            res.status(200).send(users);
        } catch (error) {
            next(error);
        }
    }

    async updateUserBlock(req, res, next) {
        try {
            const { id } = req.params;
            const { isBlocked } = req.body;

            if (typeof isBlocked !== 'boolean') {
                return next(createHttpError(400, 'isBlocked must be a boolean'));
            }

            const user = await User.findOne({ where: { id, role: 'user' } });

            if (!user) {
                return next(createHttpError(404, 'User not found'));
            }

            await user.update({ isBlocked });
            res.status(200).send({ id: user.id, isBlocked: user.isBlocked });
        } catch (error) {
            next(error);
        }
    }

    async deleteUser(req, res, next) {
        try {
            const count = await User.destroy({ where: { id: req.params.id, role: 'user' } });

            if (!count) {
                return next(createHttpError(404, 'User not found'));
            }

            res.status(204).end();
        } catch (error) {
            next(error);
        }
    }

    async makeAdmin(req, res, next) {
        try {
            const user = await User.findOne({ where: { id: req.params.id, role: 'user' } });

            if (!user) {
                return next(createHttpError(404, 'User not found'));
            }

            await user.update({ role: 'admin' });
            res.status(200).send(user.id);
        } catch (error) {
            next(error);
        }
    }

    async createUser(req, res, next) {
        const transaction = await sequelize.transaction();
        try {
            const { filename } = req.file;
            const { fullName, email, age, sex, password } = req.body;
            const numericAge = Number(age);

            const candidate = await User.findOne({ where: { email }, transaction });

            if (candidate) {
                await transaction.rollback();
                return next(createHttpError(409, 'User with this email already exists!'));
            }

            const hashPassowrd = await bcrypt.hash(password, 10);

            const createdUser = await User.create(
                {
                    fullName,
                    email,
                    age: numericAge,
                    sex,
                    password: hashPassowrd,
                    image: filename,
                    role: 'user',
                },
                { transaction },
            );

            await transaction.commit();
            const user = createdUser.get({ plain: true });
            delete user.password;
            res.status(201).send(user);
        } catch (error) {
            console.log(error);
            if (transaction && !transaction.finished) {
                await transaction.rollback();
            }
            next(error);
        }
    }
}

module.exports = new UserController();
