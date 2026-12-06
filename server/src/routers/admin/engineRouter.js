const { Router } = require('express');

const ENGINE_SCHEMA = require('../../utils/schemas/engineSchema');
const { validate, paginate } = require('../../middlewares');
const engineController = require('../../controllers/admin/engineController');

const router = new Router();

router
    .route('/')
    .post(validate(ENGINE_SCHEMA), engineController.createEngine)
    .get(paginate, engineController.getEngines);

router.route('/:id').put(validate(ENGINE_SCHEMA), engineController.updateEngine).delete(engineController.deleteEngine);

router.route('/select').get(engineController.getEnginesForSelect);

module.exports = router;
