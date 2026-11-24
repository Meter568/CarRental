const path = require('path');
const multer = require('multer');

const { staticPath } = require('../config/staticConfig');

const storageTypeImages = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.resolve(staticPath, 'images', 'types'));
    },
    filename: (req, file, cb) => {
        const now = new Date(Date.now());
        const pad = (n) => String(n).padStart(2, '0');

        const year = now.getFullYear();
        const hours = pad(now.getHours());
        const minutes = pad(now.getMinutes());
        const seconds = pad(now.getSeconds());

        cb(null, `${year}-${hours}-${minutes}-${seconds}-${file.originalname}`);
    },
});

const filterTypeImages = (req, file, cb) => {
    const MIMETYPE_REGEXP = /^image\/(png|jpeg|gif)$/;
    if (MIMETYPE_REGEXP.test(file.mimetype)) {
        return cb(null, true);
    }
    cb(new Error('Only .png, .jpeg and .gif format allowed'), false);
};

const storageCarImages = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.resolve(staticPath, 'images', 'cars'));
    },
    filename: (req, file, cb) => {
        const now = new Date(Date.now());
        const pad = (n) => String(n).padStart(2, '0');

        const year = now.getFullYear();
        const hours = pad(now.getHours());
        const minutes = pad(now.getMinutes());
        const seconds = pad(now.getSeconds());

        cb(null, `${year}-${hours}-${minutes}-${seconds}-${file.originalname}`);
    },
});

const filterCarImages = (req, file, cb) => {
    const MIMETYPE_REGEXP = /^image\/(png|jpeg|gif)$/;
    if (MIMETYPE_REGEXP.test(file.mimetype)) {
        return cb(null, true);
    }
    cb(new Error('Only .png, .jpeg and .gif format allowed'), false);
};

const storageUserImages = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.resolve(staticPath, 'images', 'users'));
    },
    filename: (req, file, cb) => {
        const now = new Date(Date.now());
        const pad = (n) => String(n).padStart(2, '0');

        const year = now.getFullYear();
        const hours = pad(now.getHours());
        const minutes = pad(now.getMinutes());
        const seconds = pad(now.getSeconds());

        cb(null, `${year}-${hours}-${minutes}-${seconds}-${file.originalname}`);
    },
});

const filterUserImages = (req, file, cb) => {
    const MIMETYPE_REGEXP = /^image\/(png|jpeg|gif)$/;
    if (MIMETYPE_REGEXP.test(file.mimetype)) {
        return cb(null, true);
    }
    cb(new Error('Only .png, .jpeg and .gif format allowed'), false);
};

module.exports.uploadTypeImages = multer({ storage: storageTypeImages, fileFilter: filterTypeImages });

module.exports.uploadCarImages = multer({ storage: storageCarImages, fileFilter: filterCarImages });

module.exports.uploadUserImages = multer({ storage: storageUserImages, fileFilter: filterUserImages });
