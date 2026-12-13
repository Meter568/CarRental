const { Car, Brand, Type, Engine, Transmission, Rental, Sequelize } = require('../../db/models');

const {
    RENTAL_STATUS: { CANCELLED, COMPLETED },
} = require('../../constants');

class CarController {
    async getCars(req, res, next) {
        try {
            const { limit, offset } = req.pagination;
            const { model } = req.query;
            const where = {};

            if (model?.trim()) {
                where.model = { [Sequelize.Op.iLike]: `%${model.trim()}%` };
            }

            ['year', 'seats', 'brandId', 'typeId', 'engineId', 'transmissionId'].forEach((field) => {
                const value = req.query[field];
                const parsedValue = Number(value);

                if (value !== undefined && value !== '' && Number.isInteger(parsedValue)) {
                    where[field] = parsedValue;
                }
            });

            const { count: total, rows: data } = await Car.findAndCountAll({
                where,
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

    async getFilterOptions(req, res, next) {
        try {
            const [brands, types, engines, transmissions] = await Promise.all([
                Brand.findAll({ attributes: ['id', 'title'], order: [['title', 'ASC']] }),
                Type.findAll({ attributes: ['id', 'title'], order: [['title', 'ASC']] }),
                Engine.findAll({ attributes: ['id', 'title'], order: [['title', 'ASC']] }),
                Transmission.findAll({ attributes: ['id', 'title'], order: [['title', 'ASC']] }),
            ]);

            res.status(200).send({ brands, types, engines, transmissions });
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

            const today = new Date();
            today.setUTCHours(0, 0, 0, 0);

            const activeRental = await Rental.findOne({
                where: {
                    carId: foundCar.id,
                    status: { [Sequelize.Op.notIn]: [CANCELLED, COMPLETED] },
                    pickUpDate: { [Sequelize.Op.lte]: today },
                    returnDate: { [Sequelize.Op.gte]: today },
                },
                order: [['returnDate', 'DESC']],
                attributes: ['returnDate'],
            });

            const upcomingRental = await Rental.findOne({
                where: {
                    carId: foundCar.id,
                    status: { [Sequelize.Op.notIn]: [CANCELLED, COMPLETED] },
                    pickUpDate: { [Sequelize.Op.gt]: today },
                },
                order: [['pickUpDate', 'ASC']],
                attributes: ['pickUpDate'],
            });

            let rentedUntil = null;
            let nextRentalDate = null;

            if (activeRental) {
                const nextAvailableDate = new Date(activeRental.returnDate);
                nextAvailableDate.setUTCDate(nextAvailableDate.getUTCDate() + 1);
                rentedUntil = nextAvailableDate.toISOString().slice(0, 10);
            }

            if (upcomingRental) {
                nextRentalDate = new Date(upcomingRental.pickUpDate).toISOString().slice(0, 10);
            }

            const car = {
                ...carData,
                brand: brandCar?.title ?? null,
                type: typeCar?.title ?? null,
                engine: engineCar?.title ?? null,
                transmission: transmissionCar?.title ?? null,
                rentedUntil,
                nextRentalDate,
            };

            res.status(200).send(car);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new CarController();
