const { Router } = require('express');

const COUNTRY_SCHEMA = require('../../utils/schemas/countrySchema');
const { paginate, validate } = require('../../middlewares');
const countryController = require('../../controllers/admin/countryController');

const router = new Router();

router
    .route('/')
    .post(validate(COUNTRY_SCHEMA), countryController.createCountry)
    .get(paginate, countryController.getCountries);

router
    .route('/:id')
    .put(validate(COUNTRY_SCHEMA), countryController.updateCountry)
    .delete(countryController.deleteCountry);

router.route('/select').get(countryController.getCountriesForSelect);

module.exports = router;
