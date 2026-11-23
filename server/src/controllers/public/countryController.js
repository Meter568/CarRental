const { Country } = require('../../db/models');

class CountryController {
    async getCountries(req, res, next) {
        try {
            const countries = await Country.findAll({
                raw: true,
                attributes: {
                    exclude: ['createdAt', 'updatedAt'],
                },
                order: ['id'],
            });
            res.status(200).send(countries);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new CountryController();
