const { Router } = require('express');

const publicRouter = require('./public');
const adminRouter = require('./admin');
const { authAdmin } = require('../middlewares');

const router = new Router();

router.use('/api', publicRouter);
router.use('/admin', authAdmin, adminRouter);

module.exports = router;
