const { Router } = require('express');

const carController = require('../../controllers/admin/carController');
const {
    upload: { uploadCarImages },
    paginate,
    resolveImages: { resolveCarImage },
} = require('../../middlewares');

const router = new Router();

router
    .route('/')
    .post(uploadCarImages.single('image'), resolveCarImage, carController.createCar)
    .get(paginate, carController.getCars);

router.route('/:id').put(uploadCarImages.single('image'), carController.updateCar).delete(carController.deleteCar);

router.route('/count').get(carController.getTotalCountCars);

module.exports = router;
