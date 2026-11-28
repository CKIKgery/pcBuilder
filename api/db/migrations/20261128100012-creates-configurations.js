'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("configurations",
    {
      id:
      {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
      },

      user_id:
      {
          type: Sequelize.INTEGER,
          allowNull: false,

          references: { model: "users", key: "id" },

          onDelete: "CASCADE",
          onUpdate: "CASCADE",
      },

      name:
      {
          type: Sequelize.STRING(100),
          allowNull: false,
      },

      cpu_id:
      {
          type: Sequelize.INTEGER,
          allowNull: true,

          references: { model: "cpus", key: "id" },

          onDelete: "SET NULL",
          onUpdate: "CASCADE",
      },

      motherboard_id:
      {
          type: Sequelize.INTEGER,
          allowNull: true,

          references: { model: "motherboards", key: "id" },

          onDelete: "SET NULL",
          onUpdate: "CASCADE",
      },

      ram_id:
      {
          type: Sequelize.INTEGER,
          allowNull: true,

          references: { model: "rams", key: "id" },

          onDelete: "SET NULL",
          onUpdate: "CASCADE",
      },

      gpu_id:
      {
          type: Sequelize.INTEGER,
          allowNull: true,

          references: { model: "gpus", key: "id" },

          onDelete: "SET NULL",
          onUpdate: "CASCADE",
      },

      psu_id:
      {
          type: Sequelize.INTEGER,
          allowNull: true,

          references: { model: "psus", key: "id" },

          onDelete: "SET NULL",
          onUpdate: "CASCADE",
      },

      case_id:
      {
          type: Sequelize.INTEGER,
          allowNull: true,

          references: { model: "cases", key: "id" },

          onDelete: "SET NULL",
          onUpdate: "CASCADE",
      },

      created_at:
      {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("configurations");
  }
};
