'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("motherboards",
    [
      { id: 1, socket_id: 1, memory_type_id: 1, form_factor_id: 1, name: "MSI MAG B550 Tomahawk", price: 59990 },
      { id: 2, socket_id: 1, memory_type_id: 1, form_factor_id: 2, name: "Gigabyte B550M DS3H", price: 39990 },
      { id: 3, socket_id: 2, memory_type_id: 2, form_factor_id: 1, name: "ASUS TUF Gaming B650-Plus", price: 89990 },
      { id: 4, socket_id: 2, memory_type_id: 2, form_factor_id: 2, name: "MSI B650M Gaming Plus WiFi", price: 69990 },
      { id: 5, socket_id: 2, memory_type_id: 2, form_factor_id: 3, name: "ASRock B650E PG-ITX WiFi", price: 99990 },
      { id: 6, socket_id: 3, memory_type_id: 1, form_factor_id: 1, name: "MSI PRO B760-P DDR4", price: 49990 },
      { id: 7, socket_id: 3, memory_type_id: 1, form_factor_id: 2, name: "ASUS PRIME B760M-A D4", price: 52990 },
      { id: 8, socket_id: 3, memory_type_id: 2, form_factor_id: 2, name: "MSI MAG B760M Mortar WiFi", price: 69990 },
      { id: 9, socket_id: 3, memory_type_id: 2, form_factor_id: 1, name: "Gigabyte Z790 Aorus Elite AX", price: 109990 },
      { id: 10, socket_id: 4, memory_type_id: 1, form_factor_id: 2, name: "ASUS PRIME H410M-K", price: 29990 },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("motherboards", null);
  }
};
