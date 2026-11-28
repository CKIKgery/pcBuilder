'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("motherboards",
    {
      id:
      {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
      },

      socket_id:
      {
          type: Sequelize.INTEGER,
          allowNull: false,

          references: { model: "sockets", key: "id" },

          onDelete: "RESTRICT",
          onUpdate: "CASCADE",
      },

      memory_type_id:
      {
          type: Sequelize.INTEGER,
          allowNull: false,

          references: { model: "memory_types", key: "id" },

          onDelete: "RESTRICT",
          onUpdate: "CASCADE",
      },

      form_factor_id:
      {
          type: Sequelize.INTEGER,
          allowNull: false,

          references: { model: "form_factors", key: "id" },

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
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("motherboards");
  }
};
