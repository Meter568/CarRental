const { Router } = require('express');

const userController = require('../../controllers/admin/userController');
const {
    authSuperAdmin,
    upload: { uploadUserImages },
    resolveImages: { resolveUserImage },
    paginate,
} = require('../../middlewares');

const router = new Router();

router
    .route('/')
    .get(paginate, userController.getUsers)
    .post(uploadUserImages.single('image'), resolveUserImage, userController.createUser);
router.patch('/:id/block', userController.updateUserBlock);
router.route('/:id').put(uploadUserImages.single('image'), userController.updateUser).delete(userController.deleteUser);
router.patch('/:id/make-admin', authSuperAdmin, userController.makeAdmin);

module.exports = router;
