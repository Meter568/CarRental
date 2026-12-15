const path = require('path');
const createHttpError = require('http-errors');

const { Car, Brand, Type, Engine, Transmission, sequelize, Sequelize } = require('../../db/models');
const { staticPath } = require('../../config/staticConfig');
const deleteFile = require('../../utils/deleteFile');

class CarController {
    async createCar(req, res, next) {
        const t = await sequelize.transaction();
        const { file, body } = req;
        const filename = file?.filename;
        const uploadedFilePath = filename ? path.resolve(staticPath, 'images', 'cars', filename) : null;

        try {
            const createdCar = await Car.create({ image: filename, ...body }, { raw: true, transaction: t });
            await t.commit();
            res.status(201).send(createdCar);
        } catch (error) {
            await t.rollback();
            if (uploadedFilePath) {
                try {
                    await deleteFile(uploadedFilePath);
                } catch (deleteError) {
                    console.error('Failed to delete uploaded car image:', deleteError.message);
                }
            }
            next(error);
        }
    }

    async getCars(req, res, next) {
        try {
            const { limit, offset } = req.pagination;

            const brand = typeof req.query.brand === 'string' ? req.query.brand.trim() : '';
            const model = typeof req.query.model === 'string' ? req.query.model.trim() : '';
            const type = typeof req.query.type === 'string' ? req.query.type.trim() : '';
            const engine = typeof req.query.engine === 'string' ? req.query.engine.trim() : '';
            const transmission = typeof req.query.transmission === 'string' ? req.query.transmission.trim() : '';

            const { count: total, rows: data } = await Car.findAndCountAll({
                where: {
                    model: { [Sequelize.Op.iLike]: `%${model}%` },
                },
                order: ['id'],
                attributes: {
                    exclude: ['brandId', 'typeId', 'engineId', 'transmissionId'],
                },
                include: [
                    {
                        model: Brand,
                        attributes: ['title'],
                        required: true,
                        ...(brand && {
                            where: { title: { [Sequelize.Op.iLike]: `%${brand}%` } },
                        }),
                    },
                    {
                        model: Type,
                        attributes: ['title'],
                        required: true,
                        ...(type && {
                            where: { title: { [Sequelize.Op.iLike]: `%${type}%` } },
                        }),
                    },
                    {
                        model: Engine,
                        attributes: ['title'],
                        required: true,
                        ...(engine && {
                            where: { title: { [Sequelize.Op.iLike]: `%${engine}%` } },
                        }),
                    },
                    {
                        model: Transmission,
                        attributes: ['title'],
                        required: true,
                        ...(transmission && {
                            where: { title: { [Sequelize.Op.iLike]: `%${transmission}%` } },
                        }),
                    },
                ],
                limit,
                offset,
            });

            const cars = data.map((car) => {
                const { Brand, Type, Engine, Transmission, ...carData } = car.toJSON();

                return {
                    ...carData,
                    brand: Brand?.title ?? null,
                    type: Type?.title ?? null,
                    engine: Engine?.title ?? null,
                    transmission: Transmission?.title ?? null,
                };
            });

            res.status(200).send({ cars, total });
        } catch (error) {
            next(error);
        }
    }

    async getTotalCountCars(req, res, next) {
        try {
            const { count } = await Car.findAndCountAll({});
            res.status(200).send(count);
        } catch (error) {
            next(error);
        }
    }

    async updateCar(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                file,
                body,
                params: { id },
            } = req;
            const filename = file?.filename;

            const carById = await Car.findByPk(id, { transaction: t });

            if (!carById) {
                await t.rollback();
                if (filename) {
                    const uploadedFilePath = path.resolve(staticPath, 'images', 'cars', filename);
                    await deleteFile(uploadedFilePath);
                }
                return next(createHttpError(404, 'Car not found ):'));
            }

            const oldImage = carById.image;

            const [count, [updatedCar]] = await Car.update(
                { image: filename, ...body },
                {
                    where: {
                        id,
                    },
                    raw: true,
                    transaction: t,
                    returning: true,
                },
            );

            if (count === 0) {
                await t.rollback();
                if (filename) {
                    const uploadedFilePath = path.resolve(staticPath, 'images', 'cars', filename);
                    await deleteFile(uploadedFilePath);
                }
                return next(createHttpError(404, 'Car not found ):'));
            }

            if (filename && oldImage && oldImage !== filename) {
                const oldImagePath = path.resolve(staticPath, 'images', 'cars', oldImage);
                await deleteFile(oldImagePath);
            }

            res.status(200).send(updatedCar);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async changeAvailable(req, res, next) {
        try {
            const {
                params: { id },
                body,
            } = req;

            const car = await Car.findByPk(id);

            if (!car) {
                return next(createHttpError(404, 'Car not found'));
            }

            const isAvailable =
                body && typeof body === 'object' && !Array.isArray(body)
                    ? body.isAvailable
                    : body;

            if (typeof isAvailable !== 'boolean') {
                return next(createHttpError(400, 'isAvailable must be a boolean'));
            }

            await car.update({ isAvailable });
            res.status(200).send({ id: car.id, isAvailable: car.isAvailable });
        } catch (error) {
            next(error);
        }
    }

    async deleteCar(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                params: { id },
            } = req;

            const car = await Car.findByPk(id, { transaction: t });

            if (car) {
                const imagePath = path.resolve(staticPath, 'images', 'cars', car.image);
                await deleteFile(imagePath);
            }

            const count = await Car.destroy({ where: { id }, transaction: t });
            if (!count) {
                await t.rollback();
                return next(createHttpError(404, 'Car not found ):'));
            }
            res.status(204).end();
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }
}

module.exports = new CarController();
