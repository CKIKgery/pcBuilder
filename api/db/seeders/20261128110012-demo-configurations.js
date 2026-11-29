'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    if(process.env.NODE_ENV !== "production") await queryInterface.bulkInsert("configurations",
    [
      { id: 1, user_id: 2, name: "Gamer gép (AM5)", cpu_id: 3, motherboard_id: 3, ram_id: 3, gpu_id: 2, psu_id: 3, case_id: 2 },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("configurations", null);
  }
};
