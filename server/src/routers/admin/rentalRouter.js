const { Router } = require('express');

const rentalController = require('../../controllers/admin/rentalController');
const { paginate } = require('../../middlewares');

const router = new Router();

router.route('/').get(paginate, rentalController.getRentals);

router.route('/:id/change-status').patch(rentalController.changeRentalStatus);

router.route('/:id/change-payment-status').patch(rentalController.changePaymnetStatus);

router.route('/:id').delete(rentalController.deleteRental);

module.exports = router;
