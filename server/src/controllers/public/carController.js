const { Car, Brand, Type, Engine, Transmission } = require('../../db/models');

class CarController {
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
                        'vin',
                        'licensePlate',
                        'createdAt',
                        'updatedAt',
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

    async getFeaturedCars(req, res, next) {
        try {
            const cars = await Car.findAll({
                order: ['id'],
                attributes: {
                    exclude: [
                        'brandId',
                        'typeId',
                        'engineId',
                        'transmissionId',
                        'vin',
                        'licensePlate',
                        'createdAt',
                        'updatedAt',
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
                limit: 5,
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

    async getCarById(req, res, next) {
        try {
            const { id } = req.params;
            const foundCar = await Car.findByPk(id, {
                attributes: {
                    exclude: [
                        'brandId',
                        'typeId',
                        'engineId',
                        'transmissionId',
                        'vin',
                        'licensePlate',
                        'createdAt',
                        'updatedAt',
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

            if (!foundCar) {
                return next(404, 'Not found car');
            }

            const {
                Brand: brandCar,
                Type: typeCar,
                Engine: engineCar,
                Transmission: transmissionCar,
                ...carData
            } = foundCar.toJSON();

            const car = {
                ...carData,
                brand: brandCar?.title ?? null,
                type: typeCar?.title ?? null,
                engine: engineCar?.title ?? null,
                transmission: transmissionCar?.title ?? null,
            };

            res.status(200).send(car);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new CarController();
