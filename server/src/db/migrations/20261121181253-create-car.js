'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('cars', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            brand_id: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'brands',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            },
            model: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            type_id: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'types',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            },
            year: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            color: {
                type: Sequelize.STRING(100),
                allowNull: false,
            },
            engine_id: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'engines',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            },
            transmission_id: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'transmissions',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            },
            seats: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            vin: {
                type: Sequelize.STRING(17),
                unique: true,
                allowNull: false,
            },
            license_plate: {
                type: Sequelize.STRING(20),
                unique: true,
                allowNull: false,
            },
            price_per_day: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: false,
            },
            image: {
                type: Sequelize.STRING,
            },
            description: {
                type: Sequelize.TEXT,
            },
            is_available: {
                type: Sequelize.BOOLEAN,
                defaultValue: true,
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
        await queryInterface.dropTable('cars');
    },
};
