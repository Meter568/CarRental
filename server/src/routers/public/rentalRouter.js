const { Router } = require('express');

const rentalController = require('../../controllers/public/rentalController');
const { auth, paginate } = require('../../middlewares');

const router = new Router();

router.route('/').post(auth, rentalController.createRental).get(auth, paginate, rentalController.getRentals);

module.exports = router;
