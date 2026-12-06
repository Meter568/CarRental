const createHttpError = require('http-errors');
const { Engine, sequelize, Sequelize } = require('../../db/models');

class EngineController {
    async createEngine(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const { body } = req;
            const createdEngine = await Engine.create(body, { raw: true, transaction: t });
            res.status(201).send(createdEngine);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async getEngines(req, res, next) {
        try {
            const { limit, offset } = req.pagination;

            const title = typeof req.query.title === 'string' ? req.query.title.trim() : '';

            const { count: total, rows: engines } = await Engine.findAndCountAll({
                where: { title: { [Sequelize.Op.iLike]: `%${title}%` } },
                raw: true,
                order: ['id'],
                limit,
                offset,
            });
            res.status(200).send({ engines, total });
        } catch (error) {
            next(error);
        }
    }

    async getEnginesForSelect(req, res, next) {
        try {
            const engines = await Engine.findAll({ attributes: ['id', 'title'] });
            res.status(200).send(engines);
        } catch (error) {
            next(error);
        }
    }

    async updateEngine(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                body,
                params: { id },
            } = req;

            const [count, [updatedEngine]] = await Engine.update(body, {
                where: {
                    id,
                },
                raw: true,
                transaction: t,
                returning: true,
            });

            if (count === 0) {
                await t.rollback();
                return next(createHttpError(404, 'Engine not found ):'));
            }

            res.status(200).send(updatedEngine);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async deleteEngine(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                params: { id },
            } = req;
            const count = await Engine.destroy({ where: { id }, transaction: t });
            if (!count) {
                await t.rollback();
                return next(createHttpError(404, 'Engine not found ):'));
            }
            res.status(204).end();
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }
}

module.exports = new EngineController();
