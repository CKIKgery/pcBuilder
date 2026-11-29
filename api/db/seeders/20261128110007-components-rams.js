'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("rams",
    [
      { id: 1, memory_type_id: 1, name: "Kingston Fury Beast 16GB DDR4 3200MHz", price: 17990, capacity_gb: 16 },
      { id: 2, memory_type_id: 1, name: "Corsair Vengeance LPX 32GB DDR4 3200MHz", price: 29990, capacity_gb: 32 },
      { id: 3, memory_type_id: 2, name: "Kingston Fury Beast 16GB DDR5 5200MHz", price: 24990, capacity_gb: 16 },
      { id: 4, memory_type_id: 2, name: "G.Skill Ripjaws S5 32GB DDR5 6000MHz", price: 44990, capacity_gb: 32 },
      { id: 5, memory_type_id: 2, name: "Corsair Vengeance 64GB DDR5 6000MHz", price: 79990, capacity_gb: 64 },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("rams", null);
  }
};
