const { Op } = require("sequelize");

const BaseRepository = require("./BaseRepository");

class RamRepository extends BaseRepository
{
    constructor(model)
    {
        super(model, { include: [ { association: "memoryType" } ] });
    }

   
    async findByMemoryType(memoryTypeId)
    {
        return await this.findAll({ where: { memory_type_id: memoryTypeId }, order: [ [ "price", "ASC" ] ] });
    }

    compatibleWhere({ motherboard } = {})
    {
        const conditions = [];

        if(motherboard) conditions.push({ memory_type_id: motherboard.memory_type_id });

        return { [Op.and]: conditions };
    }
}

module.exports = RamRepository;
