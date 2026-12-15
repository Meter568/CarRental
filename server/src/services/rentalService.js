const createHttpError = require('http-errors');

const { Rental, Payment, Car, User, Brand, Type, Location, sequelize, Sequelize } = require('../db/models');
const mailService = require('./mailService');

const { RENTAL_STATUS, PAYMENT_STATUS, PAYMENT_METHOD } = require('../constants');

class RentalService {
    async createRental(userId, body) {
        const transaction = await sequelize.transaction();

        const { carId, locationId, pickUpDate, returnDate } = body;
        const parsedCarId = Number(carId);
        const parsedLocationId = Number(locationId);

        if (!Number.isInteger(parsedCarId) || parsedCarId <= 0 ||
            !Number.isInteger(parsedLocationId) || parsedLocationId <= 0) {
            await transaction.rollback();
            throw createHttpError(400, 'Car and pickup location are required');
        }

        if (!pickUpDate || !returnDate) {
            await transaction.rollback();
            throw createHttpError(400, 'Pickup and return dates are required');
        }

        const pickup = new Date(`${pickUpDate}T00:00:00.000Z`);
        const returned = new Date(`${returnDate}T00:00:00.000Z`);

        if (Number.isNaN(pickup.getTime()) || Number.isNaN(returned.getTime()) || returned <= pickup) {
            await transaction.rollback();
            throw createHttpError(400, 'Return date must be after pickup date');
        }

        const car = await Car.findByPk(parsedCarId, {
            transaction,
            include: [
                { model: Brand, attributes: ['title'], required: false },
                { model: Type, attributes: ['title'], required: false },
            ],
        });
        if (!car) {
            await transaction.rollback();
            throw createHttpError(404, 'Car not found');
        }

        if (!car.isAvailable) {
            await transaction.rollback();
            throw createHttpError(400, 'Car is not available');
        }

        const location = await Location.findByPk(Number(locationId), { transaction });
        if (!location) {
            await transaction.rollback();
            throw createHttpError(404, 'Pickup location not found');
        }

        const conflictingRental = await Rental.findOne({
            where: {
                carId: car.id,
                status: { [Sequelize.Op.notIn]: [RENTAL_STATUS.CANCELLED, RENTAL_STATUS.COMPLETED] },
                pickUpDate: { [Sequelize.Op.lte]: returned },
                returnDate: { [Sequelize.Op.gt]: pickup },
            },
            transaction,
        });

        if (conflictingRental) {
            await transaction.rollback();
            throw createHttpError(409, 'Car is already rented for these dates');
        }

        const rentalDays = (returned - pickup) / 86400000;
        const totalAmount = (rentalDays * Number(car.pricePerDay)).toFixed(2);

        const rental = await Rental.create(
            {
                userId: Number(userId),
                carId: car.id,
                locationId: location.id,
                status: RENTAL_STATUS.PENDING,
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
                paymentMethod: PAYMENT_METHOD.CASH,
                status: PAYMENT_STATUS.PENDING,
            },
            { transaction },
        );

        await transaction.commit();

        const { email } = await User.findByPk(userId, { attributes: ['email'], raw: true });
        const carDetails = car.toJSON();

        try {
            await mailService.sendConfirmRental(email, {
                rentalId: rental.id,
                carName: `${carDetails.Brand?.title ?? ''} ${carDetails.model}`.trim(),
                carYear: carDetails.year,
                pickupDate: pickup,
                returnDate: returned,
                location: `${location.city} ${location.street} ${location.buildingNumber}`,
                totalAmount,
                paymentMethod: 'Cash',
            });
        } catch (mailError) {
            console.error('Failed to send rental confirmation email:', mailError.message);
        }
    }

    async getRentals(id, limit, offset) {
        const { count: total, rows: data } = await Rental.findAndCountAll({
            where: { userId: Number(id) },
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
                {
                    model: Payment,
                    attributes: ['status', 'paymentMethod'],
                    separate: true,
                },
            ],
            limit,
            offset,
        });

        const rentals = data.map((rental) => {
            const { Car: rentedCar, Location: location, Payments: payments, ...rentalData } = rental.toJSON();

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
                paymentMethod: payments?.[0]?.paymentMethod ?? null,
                paymentStatus: payments?.[0]?.status ?? null,
            };
        });

        return { total, rentals };
    }

    async getRentalsForAdmin(limit, offset, id, email) {
        const { count: total, rows: data } = await Rental.findAndCountAll({
            order: [['id', 'DESC']],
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
                {
                    model: Payment,
                    attributes: ['status', 'paymentMethod'],
                    separate: true,
                },
                {
                    model: User,
                    attributes: ['email'],
                    required: true,
                },
            ],
            where: {
                ...(id && { id }),
                ...(email && { '$User.email$': email }),
            },
            limit,
            offset,
        });

        const rentals = data.map((rental) => {
            const {
                Car: rentedCar,
                Location: location,
                Payments: payments,
                User: user,
                ...rentalData
            } = rental.toJSON();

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
                paymentMethod: payments?.[0]?.paymentMethod ?? null,
                paymentStatus: payments?.[0]?.status ?? null,
                renterEmail: user?.email ?? null,
            };
        });

        return { total, rentals };
    }

    async getTotalCountRentalsForAdmin() {
        const { count } = await Rental.findAndCountAll({});
        return count;
    }

    async getTotalPendingRentalsForAdmin() {
        const { count } = await Rental.findAndCountAll({ where: { status: RENTAL_STATUS.PENDING } });
        return count;
    }

    async getTotalConfirmedRentalsForAdmin() {
        const { count } = await Rental.findAndCountAll({ where: { status: RENTAL_STATUS.CONFIRMED } });
        return count;
    }

    async patchRentalStatus(id, body) {
        const transaction = await sequelize.transaction();

        if (!Object.values(RENTAL_STATUS).includes(body.status)) {
            await transaction.rollback();
            throw createHttpError(400, 'Invalid rental status');
        }

        const existRental = await Rental.findByPk(id, { raw: true, transaction });

        if (!existRental) {
            await transaction.rollback();
            throw createHttpError(404, 'Rental not found');
        }

        const [count] = await Rental.update({ status: body.status }, { where: { id }, transaction });

        if (count === 0) {
            await transaction.rollback();
            throw createHttpError(404, 'Rental not found');
        }

        await transaction.commit();
    }

    async patchPaymentStatus(id, body) {
        const transaction = await sequelize.transaction();

        if (!Object.values(PAYMENT_STATUS).includes(body.status)) {
            await transaction.rollback();
            throw createHttpError(400, 'Invalid payment status');
        }

        const existPayment = await Payment.findOne({ where: { rentalId: id }, raw: true, transaction });

        if (!existPayment) {
            await transaction.rollback();
            throw createHttpError(404, 'Payment not found');
        }

        const [count] = await Payment.update({ status: body.status }, { where: { id: existPayment.id }, transaction });

        if (count === 0) {
            await transaction.rollback();
            throw createHttpError(404, 'Payment not found');
        }

        await transaction.commit();
    }

    async deleteRentalById(id) {
        const transaction = await sequelize.transaction();

        const existRental = await Rental.findByPk(id, { raw: true, transaction });

        if (!existRental) {
            await transaction.rollback();
            throw createHttpError(404, 'Rental not found');
        }

        const count = await Rental.destroy({ where: { id }, transaction });

        if (count === 0) {
            await transaction.rollback();
            throw createHttpError(404, 'Rental not found');
        }

        await transaction.commit();
    }
}

module.exports = new RentalService();
