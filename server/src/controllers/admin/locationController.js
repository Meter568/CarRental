const createHttpError = require('http-errors');
const { Location, sequelize } = require('../../db/models');

class LocationController {
    async createLocation(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const { body } = req;
            const createdLocation = await Location.create(body, { raw: true, transaction: t });
            res.status(200).send(createdLocation);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async getLocations(req, res, next) {
        try {
            const { limit, offset } = req.pagination;

            const { count: total, rows: locations } = await Location.findAndCountAll({
                raw: true,
                order: ['id'],
                limit,
                offset,
            });
            res.status(200).send({ locations, total });
        } catch (error) {
            next(error);
        }
    }

    async updateLocation(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                body,
                params: { id },
            } = req;

            const [count, [updatedLocation]] = await Location.update(body, {
                where: { id },
                raw: true,
                transaction: t,
                returning: true,
            });

            if (count === 0) {
                await t.rollback();
                return next(createHttpError(404, 'Location not found'));
            }

            res.status(200).send(updatedLocation);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async deleteLocation(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                params: { id },
            } = req;

            const count = await Location.destroy({ where: { id }, transaction: t });

            if (!count) {
                await t.rollback();
                return next(createHttpError(404, 'Location not found'));
            }

            res.status(204).send();
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }
}

module.exports = new LocationController();
