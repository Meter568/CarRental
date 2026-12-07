const { Router } = require('express');

const typeRouter = require('./typeRouter');
const transmissionRouter = require('./transmissionRouter');
const engineRouter = require('./engineRouter');
const countryRouter = require('./countryRouter');
const brandRouter = require('./brandRouter');
const carRouter = require('./carRouter');
const userRouter = require('./userRouter');
const locationRouter = require('./locationRouter');
const rentalRouter = require('./rentalRouter');

const router = new Router();

router.use('/types', typeRouter);
router.use('/transmissions', transmissionRouter);
router.use('/engines', engineRouter);
router.use('/countries', countryRouter);
router.use('/brands', brandRouter);
router.use('/cars', carRouter);
router.use('/users', userRouter);
router.use('/locations', locationRouter);
router.use('/rentals', rentalRouter);

module.exports = router;
