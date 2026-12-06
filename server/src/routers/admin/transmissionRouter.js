const { Router } = require('express');

const TRANSMISSION_SCHEMA = require('../../utils/schemas/transmissionSchema');
const transmissionController = require('../../controllers/admin/transmissionController');
const { paginate, validate } = require('../../middlewares');

const router = new Router();

router
    .route('/')
    .post(validate(TRANSMISSION_SCHEMA), transmissionController.createTransmission)
    .get(paginate, transmissionController.getTransmissions);

router
    .route('/:id')
    .put(validate(TRANSMISSION_SCHEMA), transmissionController.updateTransmission)
    .delete(transmissionController.deleteTransmission);

router.route('/select').get(transmissionController.getTransmissionsForSelect);

module.exports = router;
