const { Op } = require("sequelize");

const BaseRepository = require("./BaseRepository");

class MotherboardRepository extends BaseRepository
{
    constructor(model)
    {
        super(model, { include: [ { association: "socket" }, { association: "memoryType" }, { association: "formFactor" } ] });
    }

   
    async findBySocketAndMemoryType(socketId, memoryTypeId)
    {
        return await this.findAll({ where: { socket_id: socketId, memory_type_id: memoryTypeId }, order: [ [ "price", "ASC" ] ] });
    }

    compatibleWhere({ cpu, ram, pcCase } = {})
    {
        const conditions = [];

        if(cpu) conditions.push({ socket_id: cpu.socket_id });

        if(ram) conditions.push({ memory_type_id: ram.memory_type_id });

       
        if(pcCase) conditions.push({ form_factor_id: { [Op.in]: (pcCase.formFactors || []).map(formFactor => formFactor.id) } });

        return { [Op.and]: conditions };
    }
}

module.exports = MotherboardRepository;
