const { Router } = require('express');

const brandController = require('../../controllers/admin/brandController');

const router = new Router();

router.route('/').post(brandController.createBrand).get(brandController.getBrands);

router.route('/:id').put(brandController.updateBrand).delete(brandController.deleteBrand);

module.exports = router;
