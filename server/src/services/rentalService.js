const createHttpError = require('http-errors');

const { Rental, Payment, Car, User, Brand, Type, Location, sequelize, Sequelize } = require('../db/models');
const mailService = require('./mailService');

class RentalService {
    async createRental(userId, body) {
        const transaction = await sequelize.transaction();

        const { carId, locationId, pickUpDate, returnDate, paymentMethod } = body;

        if (!Number.isInteger(Number(carId)) || !Number.isInteger(Number(locationId))) {
            await transaction.rollback();
            throw createHttpError(400, 'Car and pickup location are required');
        }

        if (paymentMethod !== 'cash') {
            await transaction.rollback();
            throw createHttpError(400, 'Only cash payment is currently supported');
        }

        if (!pickUpDate || !returnDate) {
            await transaction.rollback();
            throw createHttpError(400, 'Pickup and return dates are required');
        }

        const pickup = new Date(`${pickUpDate}T00:00:00.000Z`);
        const returned = new Date(`${returnDate}T00:00:00.000Z`);

        if (Number.isNaN(pickup.getTime()) || Number.isNaN(returned.getTime()) || returned <= pickup) {
            throw createHttpError(400, 'Return date must be after pickup date');
        }

        const car = await Car.findByPk(Number(carId), {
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

        const location = await Location.findByPk(Number(locationId), { transaction });
        if (!location) {
            await transaction.rollback();
            throw createHttpError(404, 'Pickup location not found');
        }

        const conflictingRental = await Rental.findOne({
            where: {
                carId: car.id,
                status: { [Sequelize.Op.notIn]: ['cancelled', 'completed'] },
                pickUpDate: { [Sequelize.Op.lte]: returned },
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
}

module.exports = new RentalService();
