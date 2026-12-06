const fs = require('fs/promises');
const path = require('path');

const { staticPath } = require('../config/staticConfig');

module.exports.resolveUserImage = async (req, res, next) => {
    try {
        if (!req.file) {
            const { sex } = req.body;

            let sourceFilename = {
                male: 'unknown_male_user.png',
                female: 'unknown_female_user.png',
                other: 'unknown_helicopter_user.png',
            }[sex];
            const sourcePath = path.resolve(staticPath, 'images', 'examples', sourceFilename);

            const now = new Date(Date.now());
            const pad = (n) => String(n).padStart(2, '0');

            const year = now.getFullYear();
            const hours = pad(now.getHours());
            const minutes = pad(now.getMinutes());
            const seconds = pad(now.getSeconds());

            const { name, ext } = path.parse(sourceFilename);
            const filename = `${year}-${hours}-${minutes}-${seconds}-${name}${ext}`;

            const destination = path.resolve(staticPath, 'images', 'users');
            const filePath = path.join(destination, filename);

            await fs.mkdir(destination, { recursive: true });

            await fs.copyFile(sourcePath, filePath);

            const { size } = await fs.stat(filePath);

            req.file = {
                fieldname: 'image',
                originalname: filename,
                encoding: '7bit',
                mimetype: 'image/png',
                destination,
                filename,
                path: filePath,
                size,
            };
        }
        next();
    } catch (error) {
        console.log(error);
        next(error);
    }
};

module.exports.resolveTypeImage = async (req, res, next) => {
    try {
        if (!req.file) {
            const sourceFilename = 'unknown-type.png';
            const sourcePath = path.resolve(staticPath, 'images', 'examples', sourceFilename);

            const now = new Date(Date.now());
            const pad = (n) => String(n).padStart(2, '0');

            const year = now.getFullYear();
            const hours = pad(now.getHours());
            const minutes = pad(now.getMinutes());
            const seconds = pad(now.getSeconds());

            const { name, ext } = path.parse(sourceFilename);
            const filename = `${year}-${hours}-${minutes}-${seconds}-${name}${ext}`;

            const destination = path.resolve(staticPath, 'images', 'types');
            const filePath = path.join(destination, filename);

            await fs.mkdir(destination, { recursive: true });

            await fs.copyFile(sourcePath, filePath);

            const { size } = await fs.stat(filePath);

            req.file = {
                fieldname: 'image',
                originalname: filename,
                encoding: '7bit',
                mimetype: 'image/png',
                destination,
                filename,
                path: filePath,
                size,
            };
        }
        next();
    } catch (error) {
        console.log(error);
        next(error);
    }
};

module.exports.resolveCarImage = async (req, res, next) => {
    try {
        if (!req.file) {
            const sourceFilename = 'unknown-car.png';
            const sourcePath = path.resolve(staticPath, 'images', 'examples', sourceFilename);

            const now = new Date(Date.now());
            const pad = (n) => String(n).padStart(2, '0');

            const year = now.getFullYear();
            const hours = pad(now.getHours());
            const minutes = pad(now.getMinutes());
            const seconds = pad(now.getSeconds());

            const { name, ext } = path.parse(sourceFilename);
            const filename = `${year}-${hours}-${minutes}-${seconds}-${name}${ext}`;

            const destination = path.resolve(staticPath, 'images', 'cars');
            const filePath = path.join(destination, filename);

            await fs.mkdir(destination, { recursive: true });

            await fs.copyFile(sourcePath, filePath);

            const { size } = await fs.stat(filePath);

            req.file = {
                fieldname: 'image',
                originalname: filename,
                encoding: '7bit',
                mimetype: 'image/png',
                destination,
                filename,
                path: filePath,
                size,
            };
        }
        next();
    } catch (error) {
        console.log(error);
        next(error);
    }
};
