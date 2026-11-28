'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("case_form_factors",
    [
      { case_id: 1, form_factor_id: 2 },
      { case_id: 1, form_factor_id: 3 },
      { case_id: 2, form_factor_id: 1 },
      { case_id: 2, form_factor_id: 2 },
      { case_id: 2, form_factor_id: 3 },
      { case_id: 3, form_factor_id: 1 },
      { case_id: 3, form_factor_id: 2 },
      { case_id: 3, form_factor_id: 3 },
      { case_id: 4, form_factor_id: 3 },
      { case_id: 5, form_factor_id: 1 },
      { case_id: 5, form_factor_id: 2 },
      { case_id: 5, form_factor_id: 3 },
      { case_id: 6, form_factor_id: 3 },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("case_form_factors", null);
  }
};
