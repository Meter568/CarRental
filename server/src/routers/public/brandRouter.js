const { Router } = require('express');

const brandController = require('../../controllers/public/brandController');

const router = new Router();

router.route('/').get(brandController.getBrands);

module.exports = router;
