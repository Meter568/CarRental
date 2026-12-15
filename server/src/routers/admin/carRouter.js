const { Router } = require('express');

const CAR_SCHEMA = require('../../utils/schemas/carSchema');
const carController = require('../../controllers/admin/carController');
const {
    upload: { uploadCarImages },
    paginate,
    resolveImages: { resolveCarImage },
    validate,
} = require('../../middlewares');

const router = new Router();

router
    .route('/')
    .post(uploadCarImages.single('image'), validate(CAR_SCHEMA), resolveCarImage, carController.createCar)
    .get(paginate, carController.getCars);

router
    .route('/:id')
    .put(uploadCarImages.single('image'), validate(CAR_SCHEMA), carController.updateCar)
    .delete(carController.deleteCar);

router.route('/count').get(carController.getTotalCountCars);

router.patch('/:id/change-available', carController.changeAvailable);

module.exports = router;
