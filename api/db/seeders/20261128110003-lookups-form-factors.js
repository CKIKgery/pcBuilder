'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("form_factors",
    [
      { id: 1, name: "ATX" },
      { id: 2, name: "Micro-ATX" },
      { id: 3, name: "Mini-ITX" },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("form_factors", null);
  }
};
