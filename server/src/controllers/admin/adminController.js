const createHttpError = require('http-errors');
const bcrypt = require('bcrypt');
const path = require('path');

const { User, sequelize, Sequelize } = require('../../db/models');
const { staticPath } = require('../../config/staticConfig');
const deleteFile = require('../../utils/deleteFile');

const {
    USER_ROLES: { ADMIN },
} = require('../../constants');

class AdminController {
    async createAdmin(req, res, next) {
        const transaction = await sequelize.transaction();
        try {
            const { filename } = req.file;
            const { fullName, email, phone, age, sex, password } = req.body;
            const numericAge = Number(age);

            const candidate = await User.findOne({ where: { email }, transaction });

            if (candidate) {
                await transaction.rollback();
                return next(createHttpError(409, 'This email already exists in database!'));
            }

            const hashPassowrd = await bcrypt.hash(password, 10);

            const createdAdmin = await User.create(
                {
                    fullName,
                    email,
                    phone,
                    age: numericAge,
                    sex,
                    password: hashPassowrd,
                    image: filename,
                    role: ADMIN,
                },
                { transaction },
            );

            await transaction.commit();
            const admin = createdAdmin.get({ plain: true });
            delete admin.password;
            res.status(201).send(admin);
        } catch (error) {
            if (transaction && !transaction.finished) {
                await transaction.rollback();
            }
            next(error);
        }
    }

    async getAdmins(req, res, next) {
        try {
            const { limit, offset } = req.pagination;

            const fullName = typeof req.query.fullName === 'string' ? req.query.fullName.trim() : '';

            const email = typeof req.query.email === 'string' ? req.query.email.trim() : '';

            const { count: total, rows: admins } = await User.findAndCountAll({
                where: {
                    fullName: { [Sequelize.Op.iLike]: `%${fullName}%` },
                    email: { [Sequelize.Op.iLike]: `%${email}%` },
                    role: ADMIN,
                },
                attributes: { exclude: ['password'] },
                raw: true,
                limit,
                offset,
                order: ['id'],
            });

            res.status(200).send({ admins, total });
        } catch (error) {
            next(error);
        }
    }

    async updateAdminBlock(req, res, next) {
        try {
            const { id } = req.params;
            const { isBlocked } = req.body;

            if (typeof isBlocked !== 'boolean') {
                return next(createHttpError(400, 'isBlocked must be a boolean'));
            }

            const admin = await User.findOne({ where: { id, role: ADMIN } });

            if (!admin) {
                return next(createHttpError(404, 'Not found'));
            }

            await admin.update({ isBlocked });
            res.status(200).send({ id: admin.id, isBlocked: admin.isBlocked });
        } catch (error) {
            next(error);
        }
    }

    async updateAdmin(req, res, next) {
        const transaction = await sequelize.transaction();
        try {
            const filename = req.file?.filename;
            const { id } = req.params;
            const { fullName, email, phone, age, sex, password } = req.body;

            const uploadedFilePath = filename ? path.resolve(staticPath, 'images', 'users', filename) : null;

            const candidate = await User.findByPk(id, {
                where: { role: ADMIN },
            });

            if (!candidate) {
                await transaction.rollback();
                if (uploadedFilePath) await deleteFile(uploadedFilePath);
                return next(createHttpError(404, 'Not found'));
            }

            const oldImage = candidate.image;

            const [count, [updatedAdmin]] = await User.update(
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
                return next(createHttpError(404, 'Not found'));
            }

            if (filename && oldImage && oldImage !== filename) {
                const oldImagePath = path.resolve(staticPath, 'images', 'users', oldImage);
                await deleteFile(oldImagePath);
            }

            delete updatedAdmin.password;

            await transaction.commit();
            res.status(200).send(updatedAdmin);
        } catch (error) {
            if (transaction && !transaction.finished) {
                await transaction.rollback();
            }
            next(error);
        }
    }

    async makeUser(req, res, next) {
        try {
            const admin = await User.findOne({ where: { id: req.params.id, role: ADMIN } });

            if (!admin) {
                return next(createHttpError(404, 'Admin not found'));
            }

            await admin.update({ role: 'user' });
            res.status(200).send(admin.id);
        } catch (error) {
            next(error);
        }
    }

    async deleteAdmin(req, res, next) {
        const transaction = await sequelize.transaction();
        try {
            const { id } = req.params;

            const candidate = await User.findByPk(id, { transaction });

            if (candidate) {
                const imagePath = path.resolve(staticPath, 'images', 'users', candidate.image);
                await deleteFile(imagePath);
            } else {
                return next(createHttpError(404, 'Admin not found'));
            }

            const count = await User.destroy({ where: { id: req.params.id, role: ADMIN } });

            if (!count) {
                await transaction.rollback();
                return next(createHttpError(400, 'Failed to delete admin'));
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

module.exports = new AdminController();
