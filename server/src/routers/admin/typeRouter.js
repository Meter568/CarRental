const { Router } = require('express');

const typeController = require('../../controllers/admin/typeController');
const {
    upload: { uploadTypeImages },
} = require('../../middlewares');

const router = new Router();

router.route('/').get(typeController.getTypes).post(uploadTypeImages.single('typeImage'), typeController.createType);

router
    .route('/:id')
    .put(uploadTypeImages.single('typeImage'), typeController.updateType)
    .delete(typeController.deleteType);

module.exports = router;
