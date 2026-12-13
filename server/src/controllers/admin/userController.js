const createHttpError = require('http-errors');
const bcrypt = require('bcrypt');
const path = require('path');

const { User, sequelize, Sequelize } = require('../../db/models');
const { staticPath } = require('../../config/staticConfig');
const deleteFile = require('../../utils/deleteFile');

const {
    USER_ROLES: { USER },
} = require('../../constants');

class UserController {
    async createUser(req, res, next) {
        const transaction = await sequelize.transaction();
        try {
            const { filename } = req.file;
            const { fullName, email, phone, age, sex, password } = req.body;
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
                    phone,
                    age: numericAge,
                    sex,
                    password: hashPassowrd,
                    image: filename,
                    role: USER,
                },
                { transaction },
            );

            await transaction.commit();
            const user = createdUser.get({ plain: true });
            delete user.password;
            res.status(201).send(user);
        } catch (error) {
            if (transaction && !transaction.finished) {
                await transaction.rollback();
            }
            next(error);
        }
    }

    async getUsers(req, res, next) {
        try {
            const { limit, offset } = req.pagination;

            const fullName = typeof req.query.fullName === 'string' ? req.query.fullName.trim() : '';

            const email = typeof req.query.email === 'string' ? req.query.email.trim() : '';

            const { count: total, rows: users } = await User.findAndCountAll({
                where: {
                    fullName: { [Sequelize.Op.iLike]: `%${fullName}%` },
                    email: { [Sequelize.Op.iLike]: `%${email}%` },
                    role: USER,
                },
                attributes: { exclude: ['password'] },
                raw: true,
                limit,
                offset,
                order: ['id'],
            });

            res.status(200).send({ users, total });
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

            const user = await User.findOne({ where: { id, role: USER } });

            if (!user) {
                return next(createHttpError(404, 'User not found'));
            }

            await user.update({ isBlocked });
            res.status(200).send({ id: user.id, isBlocked: user.isBlocked });
        } catch (error) {
            next(error);
        }
    }

    async updateUser(req, res, next) {
        const transaction = await sequelize.transaction();
        try {
            const filename = req.file?.filename;
            const { id } = req.params;
            const { fullName, email, phone, age, sex, password } = req.body;

            const uploadedFilePath = filename ? path.resolve(staticPath, 'images', 'users', filename) : null;

            const candidate = await User.findByPk(id, {
                where: { role: USER },
            });

            if (!candidate) {
                await transaction.rollback();
                if (uploadedFilePath) await deleteFile(uploadedFilePath);
                return next(createHttpError(404, 'User not found ):'));
            }

            const oldImage = candidate.image;

            const [count, [updatedUser]] = await User.update(
                {
                    fullName,
                    email,
                    phone,
                    age,
                    sex,
                    password: password ? bcrypt.hash(password, 10) : candidate.password,
                    image: filename ? filename : oldImage,
                },
                {
                    where: {
                        id,
                    },
                    transaction,
                    raw: true,
                    returning: true,
                },
            );

            if (count === 0) {
                await t.rollback();
                if (uploadedFilePath) await deleteFile(uploadedFilePath);
                return next(createHttpError(404, 'User not found ):'));
            }

            if (filename && oldImage && oldImage !== filename) {
                const oldImagePath = path.resolve(staticPath, 'images', 'users', oldImage);
                await deleteFile(oldImagePath);
            }

            delete updatedUser.password;

            await transaction.commit();
            res.status(200).send(updatedUser);
        } catch (error) {
            if (transaction && !transaction.finished) {
                await transaction.rollback();
            }
            next(error);
        }
    }

    async makeAdmin(req, res, next) {
        try {
            const user = await User.findOne({ where: { id: req.params.id, role: USER } });

            if (!user) {
                return next(createHttpError(404, 'User not found'));
            }

            await user.update({ role: 'admin' });
            res.status(200).send(user.id);
        } catch (error) {
            next(error);
        }
    }

    async deleteUser(req, res, next) {
        const transaction = await sequelize.transaction();
        try {
            const { id } = req.params;

            const candidate = await User.findByPk(id, { transaction });

            if (candidate) {
                const imagePath = path.resolve(staticPath, 'images', 'users', candidate.image);
                await deleteFile(imagePath);
            } else {
                return next(createHttpError(404, 'User not found :('));
            }

            const count = await User.destroy({ where: { id: req.params.id, role: USER } });

            if (!count) {
                await transaction.rollback();
                return next(createHttpError(400, 'Failed to delete user'));
            }

            await transaction.commit();
            res.status(204).end();
        } catch (error) {
            if (transaction && !transaction.finished) {
                await transaction.rollback();
            }
            next(error);
        }
    }
}

module.exports = new UserController();
