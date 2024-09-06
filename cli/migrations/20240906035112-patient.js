'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('patient', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      registerNumber: {
        type: Sequelize.STRING(10),
        allowNull: false,
        unique: true,
      },
      address: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      isUb: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },
      age: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      phone: {
        type: Sequelize.STRING(8),
      },
      gender: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },
      desc: {
        type: Sequelize.TEXT,
      },
      isInControl: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      deletionDate: {
        type: Sequelize.DATE,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('patient');
  },
};
