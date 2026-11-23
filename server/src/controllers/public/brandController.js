const { Country, Brand } = require('../../db/models');

class BrandController {
    async getBrands(req, res, next) {
        try {
            const brands = await Brand.findAll({
                attributes: { exclude: ['countryId', 'createdAt', 'updatedAt'] },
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
}

module.exports = new BrandController();
