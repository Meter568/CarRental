const createHttpError = require('http-errors');
const { Country, sequelize, Sequelize } = require('../../db/models');

class CountryController {
    async createCountry(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const { body } = req;
            const createdCountry = await Country.create(body, { raw: true, transaction: t });
            res.status(201).send(createdCountry);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async getCountries(req, res, next) {
        try {
            const { limit, offset } = req.pagination;

            const title = typeof req.query.title === 'string' ? req.query.title.trim() : '';

            const { count: total, rows: countries } = await Country.findAndCountAll({
                where: { title: { [Sequelize.Op.iLike]: `%${title}%` } },
                raw: true,
                order: ['id'],
                limit,
                offset,
            });
            res.status(200).send({ countries, total });
        } catch (error) {
            next(error);
        }
    }

    async getCountriesForSelect(req, res, next) {
        try {
            const countries = await Country.findAll({ attributes: ['id', 'title'] });
            res.status(200).send(countries);
        } catch (error) {
            next(error);
        }
    }

    async updateCountry(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                body,
                params: { id },
            } = req;

            const [count, [updatedCountry]] = await Country.update(body, {
                where: {
                    id,
                },
                raw: true,
                transaction: t,
                returning: true,
            });

            if (count === 0) {
                await t.rollback();
                return next(createHttpError(404, 'Country not found ):'));
            }

            res.status(200).send(updatedCountry);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async deleteCountry(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                params: { id },
            } = req;
            const count = await Country.destroy({ where: { id }, transaction: t });
            if (!count) {
                await t.rollback();
                return next(createHttpError(404, 'Country not found ):'));
            }
            res.status(204).end();
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }
}

module.exports = new CountryController();
