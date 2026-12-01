const { Router } = require('express');

const adminController = require('../../controllers/admin/adminController');
const {
    upload: { uploadUserImages },
    resolveImages: { resolveUserImage },
    paginate,
    validate,
} = require('../../middlewares');

const ADMIN_SCHEMA = require('../../utils/schemas/adminSchema');

const router = new Router();

router
    .route('/')
    .get(paginate, adminController.getAdmins)
    .post(uploadUserImages.single('image'), validate(ADMIN_SCHEMA), resolveUserImage, adminController.createAdmin);
router.patch('/:id/block', adminController.updateAdminBlock);
router
    .route('/:id')
    .put(uploadUserImages.single('image'), validate(ADMIN_SCHEMA), adminController.updateAdmin)
    .delete(adminController.deleteAdmin);
router.patch('/:id/make-user', adminController.makeUser);

module.exports = router;
