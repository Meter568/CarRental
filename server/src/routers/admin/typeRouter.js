const { Router } = require('express');

const TYPE_SCHEMA = require('../../utils/schemas/typeSchema');
const typeController = require('../../controllers/admin/typeController');
const {
    upload: { uploadTypeImages },
    validate,
    paginate,
    resolveImages: { resolveTypeImage },
} = require('../../middlewares');

const router = new Router();

router
    .route('/')
    .get(paginate, typeController.getTypes)
    .post(uploadTypeImages.single('image'), validate(TYPE_SCHEMA), resolveTypeImage, typeController.createType);

router
    .route('/:id')
    .put(uploadTypeImages.single('image'), validate(TYPE_SCHEMA), typeController.updateType)
    .delete(typeController.deleteType);

router.route('/select').get(typeController.getTypesForSelect);

module.exports = router;
