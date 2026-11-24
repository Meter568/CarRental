const { Router } = require('express');

const userController = require('../../controllers/public/userController');

const router = new Router();

router.post('/registration', userController.registration);
router.post('/login', userController.login);
router.post('/refresh', userController.refresh);
router.post('/logout', userController.logout);

module.exports = router;
