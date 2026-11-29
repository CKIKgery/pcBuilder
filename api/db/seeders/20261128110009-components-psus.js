'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("psus",
    [
      { id: 1, name: "be quiet! System Power 10 450W", price: 17990, power_watt: 450 },
      { id: 2, name: "Corsair CV550 550W", price: 18990, power_watt: 550 },
      { id: 3, name: "Seasonic Focus GX-650 650W", price: 38990, power_watt: 650 },
      { id: 4, name: "Corsair RM750e 750W", price: 44990, power_watt: 750 },
      { id: 5, name: "MSI MAG A850GL 850W", price: 52990, power_watt: 850 },
      { id: 6, name: "Corsair RM1000x 1000W", price: 69990, power_watt: 1000 },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("psus", null);
  }
};
