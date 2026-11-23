const { Router } = require('express');

const carController = require('../../controllers/public/carController');

const router = new Router();

router.route('/').get(carController.getCars);

router.route('/featured').get(carController.getFeaturedCars);

module.exports = router;
