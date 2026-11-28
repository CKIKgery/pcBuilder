'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("users",
    {
      id:
      {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
      },

      email:
      {
          type: Sequelize.STRING(255),
          unique: true,
          allowNull: false,
      },

      password_hash:
      {
          type: Sequelize.STRING,
          allowNull: false,
      },

      role:
      {
          type: Sequelize.ENUM("USER", "ADMIN"),
          defaultValue: "USER",
          allowNull: false,
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("users");
  }
};
