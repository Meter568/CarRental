const { Router } = require('express');

const userController = require('../../controllers/admin/userController');
const {
    upload: { uploadUserImages },
    resolveImages: { resolveUserImage },
    paginate,
    authOwner,
    validate,
} = require('../../middlewares');

const USER_SCHEMA = require('../../utils/schemas/usersSchema');

const router = new Router();

router
    .route('/')
    .get(paginate, userController.getUsers)
    .post(uploadUserImages.single('image'), validate(USER_SCHEMA), resolveUserImage, userController.createUser);
router.patch('/:id/block', userController.updateUserBlock);
router
    .route('/:id')
    .put(uploadUserImages.single('image'), validate(USER_SCHEMA), userController.updateUser)
    .delete(userController.deleteUser);
router.patch('/:id/make-admin', authOwner, userController.makeAdmin);

module.exports = router;
