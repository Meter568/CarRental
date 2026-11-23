const { Router } = require('express');

const typeController = require('../../controllers/public/typeController');

const router = new Router();

router.route('/').get(typeController.getTypes);

module.exports = router;
