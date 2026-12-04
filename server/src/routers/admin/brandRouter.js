const { Router } = require('express');

const brandController = require('../../controllers/admin/brandController');
const { paginate } = require('../../middlewares');

const router = new Router();

router.route('/').post(brandController.createBrand).get(paginate, brandController.getBrands);

router.route('/:id').put(brandController.updateBrand).delete(brandController.deleteBrand);

module.exports = router;
