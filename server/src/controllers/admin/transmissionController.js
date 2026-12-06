const createHttpError = require('http-errors');
const { Transmission, sequelize, Sequelize } = require('../../db/models');

class TransmissionController {
    async createTransmission(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const { body } = req;
            const createdTransmission = await Transmission.create(body, { raw: true, transaction: t });
            res.status(201).send(createdTransmission);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async getTransmissions(req, res, next) {
        try {
            const { limit, offset } = req.pagination;

            const title = typeof req.query.title === 'string' ? req.query.title.trim() : '';

            const { count: total, rows: transmissions } = await Transmission.findAndCountAll({
                where: { title: { [Sequelize.Op.iLike]: `%${title}%` } },
                raw: true,
                order: ['id'],
                limit,
                offset,
            });
            res.status(200).send({ transmissions, total });
        } catch (error) {
            next(error);
        }
    }

    async getTransmissionsForSelect(req, res, next) {
        try {
            const transmissions = await Transmission.findAll({ attributes: ['id', 'title'] });
            res.status(200).send(transmissions);
        } catch (error) {
            next(error);
        }
    }

    async updateTransmission(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                body,
                params: { id },
            } = req;

            const [count, [updatedTransmission]] = await Transmission.update(body, {
                where: {
                    id,
                },
                raw: true,
                transaction: t,
                returning: true,
            });

            if (count === 0) {
                await t.rollback();
                return next(createHttpError(404, 'Transmission not found ):'));
            }

            res.status(200).send(updatedTransmission);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async deleteTransmission(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                params: { id },
            } = req;
            const count = await Transmission.destroy({ where: { id }, transaction: t });
            if (!count) {
                await t.rollback();
                return next(createHttpError(404, 'Transmission not found ):'));
            }
            res.status(204).end();
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }
}

module.exports = new TransmissionController();
