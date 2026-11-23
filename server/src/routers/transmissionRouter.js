const { Router } = require('express');

const transmissionController = require('../controllers/transmissionController');

const router = new Router();

router.route('/').post(transmissionController.createTransmission).get(transmissionController.getTransmissions);

router.route('/:id').put(transmissionController.updateTransmission).delete(transmissionController.deleteTransmission);

module.exports = router;
