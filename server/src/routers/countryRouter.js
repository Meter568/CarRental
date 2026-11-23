const { Router } = require('express');

const countryController = require('../controllers/countryController');

const router = new Router();

router.route('/').post(countryController.createCountry).get(countryController.getCountries);

router.route('/:id').put(countryController.updateCountry).delete(countryController.deleteCountry);

module.exports = router;
