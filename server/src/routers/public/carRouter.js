const { Router } = require('express');

const carController = require('../../controllers/public/carController');

const router = new Router();

router.route('/').get(carController.getCars);

router.route('/featured').get(carController.getFeaturedCars);

router.route('/:id').get(carController.getCarById);

module.exports = router;
