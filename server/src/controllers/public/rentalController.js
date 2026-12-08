const rentalService = require('../../services/rentalService');

class RentalController {
    async createRental(req, res, next) {
        try {
            const {
                params: { id: userId },
                body,
            } = req;
            await rentalService.createRental(userId, body);
            res.status(201).send();
        } catch (error) {
            next(error);
        }
    }

    async getRentals(req, res, next) {
        try {
            const { limit, offset } = req.pagination;
            const { id } = req.params;
            const data = await rentalService.getRentals(id, limit, offset);
            res.status(200).send(data);
        } catch (error) {
            console.log(error);
            next(error);
        }
    }
}

module.exports = new RentalController();
