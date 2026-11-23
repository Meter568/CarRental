const { Router } = require('express');

const engineController = require('../../controllers/public/engineController');

const router = new Router();

router.route('/').get(engineController.getEngines);

module.exports = router;
