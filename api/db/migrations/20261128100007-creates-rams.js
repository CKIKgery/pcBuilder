'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("rams",
    {
      id:
      {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
      },

      memory_type_id:
      {
          type: Sequelize.INTEGER,
          allowNull: false,

          references: { model: "memory_types", key: "id" },

          onDelete: "RESTRICT",
          onUpdate: "CASCADE",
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

      capacity_gb:
      {
          type: Sequelize.INTEGER,
          allowNull: false,
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("rams");
  }
};
