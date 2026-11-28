'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("cases",
    {
      id:
      {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
      },

      name:
      {
          type: Sequelize.STRING(100),
          allowNull: false,
      },

      price:
      {
          type: Sequelize.DECIMAL(10, 2),
          allowNull: false,
      },

      max_gpu_length_mm:
      {
          type: Sequelize.INTEGER,
          allowNull: false,
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("cases");
  }
};
