const createHttpError = require('http-errors');

const { Rental, Payment, Car, Brand, Type, Location, sequelize, Sequelize } = require('../../db/models');

class RentalController {
    async createRental(req, res, next) {
        const transaction = await sequelize.transaction();

        try {
            const {
                params: { id: userId },
                body,
            } = req;

            const { carId, locationId, pickUpDate, returnDate, paymentMethod } = body;

            if (!Number.isInteger(Number(carId)) || !Number.isInteger(Number(locationId))) {
                throw createHttpError(400, 'Car and pickup location are required');
            }

            if (paymentMethod !== 'cash') {
                throw createHttpError(400, 'Only cash payment is currently supported');
            }

            if (!pickUpDate || !returnDate) {
                throw createHttpError(400, 'Pickup and return dates are required');
            }

            const pickup = new Date(`${pickUpDate}T00:00:00.000Z`);
            const returned = new Date(`${returnDate}T00:00:00.000Z`);

            if (Number.isNaN(pickup.getTime()) || Number.isNaN(returned.getTime()) || returned <= pickup) {
                throw createHttpError(400, 'Return date must be after pickup date');
            }

            const car = await Car.findByPk(Number(carId), { transaction });
            if (!car) {
                throw createHttpError(404, 'Car not found');
            }

            const location = await Location.findByPk(Number(locationId), { transaction });
            if (!location) {
                throw createHttpError(404, 'Pickup location not found');
            }

            const conflictingRental = await Rental.findOne({
                where: {
                    carId: car.id,
                    status: { [Sequelize.Op.notIn]: ['cancelled', 'completed'] },
                    pickUpDate: { [Sequelize.Op.lt]: returned },
                    returnDate: { [Sequelize.Op.gt]: pickup },
                },
                transaction,
            });

            if (conflictingRental) {
                throw createHttpError(409, 'Car is already rented for these dates');
            }

            const rentalDays = (returned - pickup) / 86400000;
            const totalAmount = (rentalDays * Number(car.pricePerDay)).toFixed(2);

            const rental = await Rental.create(
                {
                    userId: Number(userId),
                    carId: car.id,
                    locationId: location.id,
                    status: 'pending',
                    totalAmount,
                    pickUpDate: pickup,
                    returnDate: returned,
                },
                { transaction },
            );

            await Payment.create(
                {
                    rentalId: rental.id,
                    amount: totalAmount,
                    currency: 'USD',
                    paymentMethod: 'cash',
                    status: 'pending',
                },
                { transaction },
            );

            await Car.update({ isAvailable: false }, { where: { id: car.id }, transaction });

            await transaction.commit();

            res.status(201).send();
        } catch (error) {
            if (!transaction.finished) {
                await transaction.rollback();
            }
            next(error);
        }
    }

    async getRentals(req, res, next) {
        try {
            const { limit, offset } = req.pagination;

            const { count: total, rows: data } = await Rental.findAndCountAll({
                where: { userId: Number(req.params.id) },
                order: [['id', 'ASC']],
                attributes: { exclude: ['userId', 'carId', 'locationId', 'updatedAt'] },
                include: [
                    {
                        model: Car,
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
                        ],
                    },
                    {
                        model: Location,
                        attributes: ['city', 'street', 'buildingNumber'],
                    },
                ],
                limit,
                offset,
            });

            const rentals = data.map((rental) => {
                const { Car: rentedCar, Location: location, ...rentalData } = rental.toJSON();

                let car = null;

                if (rentedCar) {
                    const { Brand: rentedBrand, Type: rentedType, ...carData } = rentedCar;
                    car = {
                        ...carData,
                        brand: rentedBrand?.title ?? null,
                        type: rentedType?.title ?? null,
                    };
                }

                const locationText = location ? `${location.city} ${location.street} ${location.buildingNumber}` : null;

                return {
                    ...rentalData,
                    car,
                    location: locationText,
                };
            });

            res.status(200).send({ total, rentals });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new RentalController();
