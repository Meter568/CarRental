const { Router } = require('express');

const userRouter = require('./userRouter');
const adminRouter = require('./adminRouter');
const carRouter = require('./carRouter');
const typeRouter = require('./typeRouter');
const transmissionRouter = require('./transmissionRouter');
const engineRouter = require('./engineRouter');
const countryRouter = require('./countryRouter');
const brandRouter = require('./brandRouter');
const locationRouter = require('./locationRouter');
const rentalRouter = require('./rentalRouter');
const { authOwner } = require('../../middlewares');

const router = new Router();

router.use('/users', userRouter);
router.use('/admins', authOwner, adminRouter);
router.use('/cars', carRouter);
router.use('/types', typeRouter);
router.use('/transmissions', transmissionRouter);
router.use('/engines', engineRouter);
router.use('/countries', countryRouter);
router.use('/brands', brandRouter);
router.use('/locations', locationRouter);
router.use('/rentals', rentalRouter);

module.exports = router;
