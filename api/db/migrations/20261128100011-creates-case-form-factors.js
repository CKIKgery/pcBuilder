'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("case_form_factors",
    {
      case_id:
      {
          type: Sequelize.INTEGER,
          primaryKey: true,
          allowNull: false,

          references: { model: "cases", key: "id" },

          onDelete: "CASCADE",
          onUpdate: "CASCADE",
      },

      form_factor_id:
      {
          type: Sequelize.INTEGER,
          primaryKey: true,
          allowNull: false,

          references: { model: "form_factors", key: "id" },

          onDelete: "CASCADE",
          onUpdate: "CASCADE",
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("case_form_factors");
  }
};
