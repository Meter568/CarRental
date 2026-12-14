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
router.post('/reset/send-code', userController.sendForgetPasswordCode);
router.post('/reset', userController.forgetPassword);
router.put('/update', auth, uploadUserImages.single('image'), userController.updateUser);
router.post('/change-email/send-code', auth, userController.sendChangeEmailCode);
router.post('/change-email', auth, userController.changeAuthorizedUserEmail);

module.exports = router;
