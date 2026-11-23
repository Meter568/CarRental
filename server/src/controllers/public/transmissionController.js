const { Transmission, } = require('../../db/models');

class TransmissionController {
    async getTransmissions(req, res, next) {
        try {
            const transmissions = await Transmission.findAll({
                raw: true,
                attributes: {
                    exclude: ['createdAt', 'updatedAt'],
                },
                order: ['id'],
            });
            res.status(200).send(transmissions);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new TransmissionController();
