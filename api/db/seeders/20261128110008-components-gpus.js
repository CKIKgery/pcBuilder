'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("gpus",
    [
      { id: 1, name: "Palit GeForce RTX 4060 Dual", price: 119990, length_mm: 240, tdp_watt: 115 },
      { id: 2, name: "MSI GeForce RTX 4060 Ti Ventus 2X", price: 159990, length_mm: 247, tdp_watt: 160 },
      { id: 3, name: "ASUS TUF GeForce RTX 4070 Super", price: 269990, length_mm: 301, tdp_watt: 220 },
      { id: 4, name: "Sapphire Pulse Radeon RX 7600", price: 109990, length_mm: 240, tdp_watt: 165 },
      { id: 5, name: "XFX Radeon RX 7800 XT Speedster Merc 319", price: 219990, length_mm: 340, tdp_watt: 263 },
      { id: 6, name: "MSI GeForce RTX 4090 Gaming X Trio", price: 749990, length_mm: 337, tdp_watt: 450 },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("gpus", null);
  }
};
