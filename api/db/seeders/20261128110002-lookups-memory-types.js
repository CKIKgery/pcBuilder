'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("memory_types",
    [
      { id: 1, name: "DDR4" },
      { id: 2, name: "DDR5" },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("memory_types", null);
  }
};
