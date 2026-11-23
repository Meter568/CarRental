const { Router } = require('express');

const transmissionController = require('../../controllers/public/transmissionController');

const router = new Router();

router.route('/').get(transmissionController.getTransmissions);

module.exports = router;
