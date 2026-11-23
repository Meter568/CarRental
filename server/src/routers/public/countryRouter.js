const { Router } = require('express');

const countryController = require('../../controllers/public/countryController');

const router = new Router();

router.route('/').get(countryController.getCountries);

module.exports = router;
