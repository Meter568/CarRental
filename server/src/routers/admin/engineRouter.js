const { Router } = require('express');

const engineController = require('../../controllers/admin/engineController');

const router = new Router();

router.route('/').post(engineController.createEngine).get(engineController.getEngines);

router.route('/:id').put(engineController.updateEngine).delete(engineController.deleteEngine);

module.exports = router;
