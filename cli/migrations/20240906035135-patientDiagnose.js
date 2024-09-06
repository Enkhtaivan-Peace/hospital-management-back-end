'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('patientDiagnose', {
      patientId: {
        type: Sequelize.INTEGER,
        references: { model: 'patient', key: 'id' },
        allowNull: false,
      },
      diagnoseId: {
        type: Sequelize.INTEGER,
        references: { model: 'diagnose', key: 'id' },
        allowNull: false,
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
    await queryInterface.dropTable('patientDiagnose');
  },
};
