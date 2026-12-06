const path = require('path');
const createHttpError = require('http-errors');

const { Type, sequelize, Sequelize } = require('../../db/models');
const { staticPath } = require('../../config/staticConfig');
const deleteFile = require('../../utils/deleteFile');

class TypeController {
    async createType(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                file: { filename },
                body,
            } = req;
            const createdType = await Type.create({ image: filename, ...body }, { raw: true, transaction: t });
            res.status(201).send(createdType);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async getTypes(req, res, next) {
        try {
            const { limit, offset } = req.pagination;

            const title = typeof req.query.title === 'string' ? req.query.title.trim() : '';

            const { count: total, rows: types } = await Type.findAndCountAll({
                where: { title: { [Sequelize.Op.iLike]: `%${title}%` } },
                raw: true,
                order: ['id'],
                limit,
                offset,
            });
            res.status(200).send({ types, total });
        } catch (error) {
            next(error);
        }
    }

    async getTypesForSelect(req, res, next) {
        try {
            const types = await Type.findAll({ attributes: ['id', 'title'] });
            res.status(200).send(types);
        } catch (error) {
            next(error);
        }
    }

    async updateType(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                file,
                body,
                params: { id },
            } = req;
            const filename = file?.filename;

            const typeById = await Type.findByPk(id, { transaction: t });

            if (!typeById) {
                await t.rollback();
                if (filename) {
                    const uploadedFilePath = path.resolve(staticPath, 'images', 'types', filename);
                    await deleteFile(uploadedFilePath);
                }
                return next(createHttpError(404, 'Type not found ):'));
            }

            const oldImage = typeById.image;

            const [count, [updatedType]] = await Type.update(
                { image: filename, ...body },
                {
                    where: {
                        id,
                    },
                    raw: true,
                    transaction: t,
                    returning: true,
                },
            );

            if (count === 0) {
                await t.rollback();
                if (filename) {
                    const uploadedFilePath = path.resolve(staticPath, 'images', 'types', filename);
                    await deleteFile(uploadedFilePath);
                }
                return next(createHttpError(404, 'Type not found ):'));
            }

            if (filename && oldImage && oldImage !== filename) {
                const oldImagePath = path.resolve(staticPath, 'images', 'types', oldImage);
                await deleteFile(oldImagePath);
            }

            res.status(200).send(updatedType);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async deleteType(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                params: { id },
            } = req;

            const type = await Type.findByPk(id, { transaction: t });

            if (type) {
                const imagePath = path.resolve(staticPath, 'images', 'types', type.image);
                await deleteFile(imagePath);
            }

            const count = await Type.destroy({ where: { id }, transaction: t });
            if (!count) {
                await t.rollback();
                return next(createHttpError(404, 'Type not found ):'));
            }
            res.status(204).end();
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }
}

module.exports = new TypeController();
