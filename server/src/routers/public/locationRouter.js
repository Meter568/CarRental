const { Router } = require('express');

const locationController = require('../../controllers/public/locationController');

const router = new Router();

router.route('/select').get(locationController.getLocationsForSelect);

module.exports = router;
