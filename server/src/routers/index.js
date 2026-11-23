const { Router } = require('express');

const publicRouter = require('./public');
const adminRouter = require('./admin');

const router = new Router();

router.use('/api', publicRouter);
router.use('/admin', adminRouter);

module.exports = router;
