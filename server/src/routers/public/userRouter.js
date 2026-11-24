const { Router } = require('express');

const userController = require('../../controllers/public/userController');
const {
    auth,
    upload: { uploadUserImages },
} = require('../../middlewares');

const router = new Router();

router.post('/registration', userController.registration);
router.post('/login', userController.login);
router.post('/refresh', userController.refresh);
router.post('/logout', userController.logout);
router.put('/update', auth, uploadUserImages.single('image'), userController.updateUser);

module.exports = router;
