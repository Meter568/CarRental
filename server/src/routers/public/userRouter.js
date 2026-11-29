const { Router } = require('express');

const userController = require('../../controllers/public/userController');
const {
    auth,
    upload: { uploadUserImages },
    resolveImages: { resolveUserImage },
} = require('../../middlewares');

const router = new Router();

router.post('/registration/send-code', userController.sendRegistrationCode);
router.post('/registration', resolveUserImage, userController.registration);
router.post('/login', userController.login);
router.get('/refresh', userController.refresh);
router.get('/me', auth, userController.getAuthorizedUser);
router.post('/logout', userController.logout);
router.put('/update', auth, uploadUserImages.single('image'), userController.updateUser);

module.exports = router;
