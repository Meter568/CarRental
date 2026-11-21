'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('payments', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            rental_id: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'rentals',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            },
            amount: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: false,
            },
            currency: {
                type: Sequelize.STRING,
                allowNull: false,
                defaultValue: 'USD',
            },
            payment_method: {
                type: Sequelize.ENUM('cash', 'card'),
                allowNull: false,
            },
            stripe_payment_intent_id: {
                type: Sequelize.STRING,
                unique: true,
            },
            status: {
                type: Sequelize.ENUM('pending', 'succeeded', 'cancelled'),
                allowNull: false,
            },
            paid_at: {
                type: Sequelize.DATE,
            },
            created_at: {
                allowNull: false,
                type: Sequelize.DATE,
            },
            updated_at: {
                allowNull: false,
                type: Sequelize.DATE,
            },
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('payments');
        await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_payments_payment_method";');
        await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_payments_status";');
    },
};
