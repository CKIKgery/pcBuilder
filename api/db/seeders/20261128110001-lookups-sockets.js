'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("sockets",
    [
      { id: 1, name: "AM4" },
      { id: 2, name: "AM5" },
      { id: 3, name: "LGA1700" },
      { id: 4, name: "LGA1200" },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("sockets", null);
  }
};
