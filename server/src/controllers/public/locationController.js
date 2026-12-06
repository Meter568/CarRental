const { Location } = require('../../db/models');

class LocationController {
    async getLocationsForSelect(req, res, next) {
        try {
            const locations = await Location.findAll({
                raw: true,
                attributes: {
                    exclude: ['createdAt', 'updatedAt'],
                },
                order: ['id'],
            });
            res.status(200).send(locations);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new LocationController();
