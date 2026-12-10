const { Router } = require('express');

const rentalController = require('../../controllers/admin/rentalController');
const { paginate } = require('../../middlewares');

const router = new Router();

router.route('/').get(paginate, rentalController.getRentals);

router.route('/:id/change-status').patch(rentalController.changeRentalStatus);

router.route('/:id/change-payment-status').patch(rentalController.changePaymnetStatus);

router.route('/:id').delete(rentalController.deleteRental);

router.route('/count').get(rentalController.getTotalCountRentals);

router.route('/count-pending').get(rentalController.getTotalCountPendingRentals);

router.route('/count-confirmed').get(rentalController.getTotalCountConfirmedRentals);

module.exports = router;
