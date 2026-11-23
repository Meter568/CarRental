const { Router } = require('express');

const carController = require('../../controllers/admin/carController');
const {
    upload: { uploadCarImages },
} = require('../../middlewares');

const router = new Router();

router.route('/').post(uploadCarImages.single('carImage'), carController.createCar).get(carController.getCars);

router.route('/:id').put(uploadCarImages.single('carImage'), carController.updateCar).delete(carController.deleteCar);

module.exports = router;
