const { Router } = require('express');

const LOCATION_SCHEMA = require('../../utils/schemas/locationSchema');
const locationController = require('../../controllers/admin/locationController');
const { paginate, validate } = require('../../middlewares');

const router = new Router();

router
    .route('/')
    .post(validate(LOCATION_SCHEMA), locationController.createLocation)
    .get(paginate, locationController.getLocations);

router.route('/:id').put(locationController.updateLocation).delete(locationController.deleteLocation);

module.exports = router;
