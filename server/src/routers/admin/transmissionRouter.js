const { Router } = require('express');

const transmissionController = require('../../controllers/admin/transmissionController');
const { paginate } = require('../../middlewares');

const router = new Router();

router
    .route('/')
    .post(transmissionController.createTransmission)
    .get(paginate, transmissionController.getTransmissions);

router.route('/:id').put(transmissionController.updateTransmission).delete(transmissionController.deleteTransmission);

module.exports = router;
