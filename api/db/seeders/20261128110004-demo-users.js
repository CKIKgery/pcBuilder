'use strict';

const { hashPassword } = require("../../utilities/authUtils");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    if(process.env.NODE_ENV !== "production") await queryInterface.bulkInsert("users",
    [
      { id: 1, email: "admin@pcbuilder.hu", password_hash: hashPassword("Admin1234!"), role: "ADMIN" },
      { id: 2, email: "user@pcbuilder.hu", password_hash: hashPassword("User1234!"), role: "USER" },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("users", null);
  }
};
