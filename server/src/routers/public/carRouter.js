const { Router } = require('express');

const carController = require('../../controllers/public/carController');

const { paginate } = require('../../middlewares');

const router = new Router();

router.route('/').get(paginate, carController.getCars);

router.route('/filter-options').get(carController.getFilterOptions);

router.route('/featured').get(carController.getFeaturedCars);

router.route('/:id').get(carController.getCarById);

module.exports = router;
