const createHttpError = require('http-errors');
const { Engine, sequelize } = require('../../db/models');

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
            const engines = await Engine.findAll({
                raw: true,
                order: ['id'],
            });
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
