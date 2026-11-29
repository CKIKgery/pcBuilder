'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("cpus",
    [
      { id: 1, socket_id: 1, name: "AMD Ryzen 5 5600", price: 59990, tdp_watt: 65 },
      { id: 2, socket_id: 1, name: "AMD Ryzen 7 5700X", price: 89990, tdp_watt: 65 },
      { id: 3, socket_id: 2, name: "AMD Ryzen 5 7600", price: 94990, tdp_watt: 65 },
      { id: 4, socket_id: 2, name: "AMD Ryzen 7 7800X3D", price: 189990, tdp_watt: 120 },
      { id: 5, socket_id: 3, name: "Intel Core i5-12400F", price: 64990, tdp_watt: 65 },
      { id: 6, socket_id: 3, name: "Intel Core i5-13600K", price: 134990, tdp_watt: 125 },
      { id: 7, socket_id: 3, name: "Intel Core i7-14700K", price: 199990, tdp_watt: 125 },
      { id: 8, socket_id: 4, name: "Intel Core i3-10100F", price: 34990, tdp_watt: 65 },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("cpus", null);
  }
};
