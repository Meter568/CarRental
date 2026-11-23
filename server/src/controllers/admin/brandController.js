const createHttpError = require('http-errors');
const { Country, Brand, sequelize } = require('../../db/models');

class BrandController {
    async createBrand(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const { body } = req;
            const createdBrand = await Brand.create(body, { raw: true, transaction: t });
            res.status(201).send(createdBrand);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async getBrands(req, res, next) {
        try {
            const brands = await Brand.findAll({
                attributes: { exclude: ['countryId'] },
                include: {
                    model: Country,
                    attributes: ['title'],
                    required: true,
                },
            });

            const data = brands.map((brand) => {
                const { Country, ...brandData } = brand.toJSON();

                return {
                    ...brandData,
                    country: Country?.title ?? null,
                };
            });

            res.status(200).send(data);
        } catch (error) {
            next(error);
        }
    }

    async updateBrand(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                body,
                params: { id },
            } = req;

            const [count, [updatedBrand]] = await Brand.update(body, {
                where: {
                    id,
                },
                raw: true,
                transaction: t,
                returning: true,
            });

            if (count === 0) {
                await t.rollback();
                return next(createHttpError(404, 'Brand not found ):'));
            }

            res.status(200).send(updatedBrand);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async deleteBrand(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                params: { id },
            } = req;
            const count = await Brand.destroy({ where: { id }, transaction: t });
            if (!count) {
                await t.rollback();
                return next(createHttpError(404, 'Brand not found ):'));
            }
            res.status(204).end();
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }
}

module.exports = new BrandController();
