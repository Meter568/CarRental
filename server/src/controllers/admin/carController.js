const path = require('path');
const createHttpError = require('http-errors');

const { Car, Brand, Type, Engine, Transmission, sequelize } = require('../../db/models');
const { staticPath } = require('../../config/staticConfig');
const deleteFile = require('../../utils/deleteFile');

class CarController {
    async createCar(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                file: { filename },
                body,
            } = req;
            const createdCar = await Car.create({ image: filename, ...body }, { raw: true, transaction: t });
            res.status(201).send(createdCar);
            await t.commit();
        } catch (error) {
            await t.rollback();
            next(error);
        }
    }

    async getCars(req, res, next) {
        try {
            const cars = await Car.findAll({
                order: ['id'],
                attributes: {
                    exclude: [
                        'brandId',
                        'typeId',
                        'engineId',
                        'transmissionId',
                    ],
                },
                include: [
                    {
                        model: Brand,
                        attributes: ['title'],
                        required: true,
                    },
                    {
                        model: Type,
                        attributes: ['title'],
                        required: true,
                    },
                    {
                        model: Engine,
                        attributes: ['title'],
                        required: true,
                    },
                    {
                        model: Transmission,
                        attributes: ['title'],
                        required: true,
                    },
                ],
            });

            const data = cars.map((car) => {
                const { Brand, Type, Engine, Transmission, ...carData } = car.toJSON();

                return {
                    ...carData,
                    brand: Brand?.title ?? null,
                    type: Type?.title ?? null,
                    engine: Engine?.title ?? null,
                    transmission: Transmission?.title ?? null,
                };
            });

            res.status(200).send(data);
        } catch (error) {
            next(error);
        }
    }

    async updateCar(req, res, next) {
        const t = await sequelize.transaction();
        try {
            const {
                file: { filename },
                body,
                params: { id },
            } = req;

            const uploadedFilePath = path.resolve(staticPath, 'images', 'cars', filename);

            const carById = await Car.findByPk(id, { transaction: t });

            if (!carById) {
                await t.rollback();
                await deleteFile(uploadedFilePath);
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
                await deleteFile(uploadedFilePath);
                return next(createHttpError(404, 'Car not found ):'));
            }

            if (oldImage && oldImage !== filename) {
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
