const rentalService = require('../../services/rentalService');

class RentalController {
    async getRentals(req, res, next) {
        try {
            const { limit, offset } = req.pagination;
            const { id, email } = req.query;

            const data = await rentalService.getRentalsForAdmin(limit, offset, id, email);
            res.status(200).send(data);
        } catch (error) {
            next(error);
        }
    }

    async getTotalCountRentals(req, res, next) {
        try {
            const count = await rentalService.getTotalCountRentalsForAdmin();
            res.status(200).send(count);
        } catch (error) {
            next(error);
        }
    }

    async getTotalCountPendingRentals(req, res, next) {
        try {
            const count = await rentalService.getTotalPendingRentalsForAdmin();
            res.status(200).send(count);
        } catch (error) {
            next(error);
        }
    }

    async getTotalCountConfirmedRentals(req, res, next) {
        try {
            const count = await rentalService.getTotalConfirmedRentalsForAdmin();
            res.status(200).send(count);
        } catch (error) {
            next(error);
        }
    }

    async changeRentalStatus(req, res, next) {
        try {
            const {
                params: { id },
                body,
            } = req;
            await rentalService.patchRentalStatus(id, body);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    }

    async changePaymnetStatus(req, res, next) {
        try {
            const {
                params: { id },
                body,
            } = req;
            await rentalService.patchPaymentStatus(id, body);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    }

    async deleteRental(req, res, next) {
        try {
            const {
                params: { id },
            } = req;
            await rentalService.deleteRentalById(id);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new RentalController();
