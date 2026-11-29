const { Op, literal } = require("sequelize");

const BaseRepository = require("./BaseRepository");

class CaseRepository extends BaseRepository
{
    constructor(model)
    {
        super(model, { include: [ { association: "formFactors", through: { attributes: [] } } ] });
    }

   
    async findSupportingFormFactor(formFactorId)
    {
        return await this.findAll({ where: this.supportingFormFactorWhere(formFactorId), order: [ [ "price", "ASC" ] ] });
    }

    supportingFormFactorWhere(formFactorId)
    {
        const id = Number.parseInt(formFactorId, 10);

        return { id: { [Op.in]: literal(`(SELECT case_id FROM case_form_factors WHERE form_factor_id = ${id})`) } };
    }

  
    async setFormFactors(caseId, formFactorIds)
    {
        return await this.run(async () =>
        {
            const pcCase = await this.model.findByPk(caseId);

            await pcCase.setFormFactors(formFactorIds);
        });
    }

    compatibleWhere({ motherboard, gpu } = {})
    {
        const conditions = [];

        if(motherboard) conditions.push(this.supportingFormFactorWhere(motherboard.form_factor_id));

        if(gpu) conditions.push({ max_gpu_length_mm: { [Op.gte]: gpu.length_mm } });

        return { [Op.and]: conditions };
    }
}

module.exports = CaseRepository;
