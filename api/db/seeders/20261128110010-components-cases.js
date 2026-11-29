'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("cases",
    [
      { id: 1, name: "Cooler Master MasterBox Q300L", price: 19990, max_gpu_length_mm: 360 },
      { id: 2, name: "NZXT H5 Flow", price: 29990, max_gpu_length_mm: 365 },
      { id: 3, name: "Fractal Design Meshify 2", price: 44990, max_gpu_length_mm: 315 },
      { id: 4, name: "Fractal Design Terra", price: 59990, max_gpu_length_mm: 322 },
      { id: 5, name: "Corsair 4000D Airflow", price: 32990, max_gpu_length_mm: 360 },
      { id: 6, name: "Cooler Master NR200P", price: 39990, max_gpu_length_mm: 330 },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("cases", null);
  }
};
