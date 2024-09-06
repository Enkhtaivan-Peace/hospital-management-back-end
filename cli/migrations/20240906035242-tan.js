'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('tan', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING(255),
        allowNull: false,
        unique: {
          name: 'name',
          msg: 'Тангийн нэр талбарын утга давхардахгүй байх ёстой',
        },
      },
      desc: {
        type: Sequelize.TEXT,
        allowNull: true,
        validate: {
          len: {
            args: [10, 500], // Enforce desc to be between 10 and 500 characters
            msg: 'Тайлбарын урт 10-500 тэмдэгт байх ёстой',
          },
        },
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('tan');
  },
};
