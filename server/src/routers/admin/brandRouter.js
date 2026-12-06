const { Router } = require('express');

const BRAND_SCHEMA = require('../../utils/schemas/brandSchema');
const { paginate, validate } = require('../../middlewares');
const brandController = require('../../controllers/admin/brandController');

const router = new Router();

router.route('/').post(validate(BRAND_SCHEMA), brandController.createBrand).get(paginate, brandController.getBrands);

router.route('/:id').put(validate(BRAND_SCHEMA), brandController.updateBrand).delete(brandController.deleteBrand);

router.route('/select').get(brandController.getBrandsForSelect);

module.exports = router;
