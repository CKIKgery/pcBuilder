const { Op } = require("sequelize");

const BaseRepository = require("./BaseRepository");
const { maxTdpForPsu } = require("../utilities/compatibility");

class GpuRepository extends BaseRepository
{
  
    async findShorterThan(maxLengthMm)
    {
        return await this.findAll({ where: { length_mm: { [Op.lte]: maxLengthMm } }, order: [ [ "price", "ASC" ] ] });
    }

    compatibleWhere({ pcCase, cpu, psu } = {})
    {
        const conditions = [];

        if(pcCase) conditions.push({ length_mm: { [Op.lte]: pcCase.max_gpu_length_mm } });

        if(psu) conditions.push({ tdp_watt: { [Op.lte]: maxTdpForPsu(psu, cpu ? cpu.tdp_watt : 0) } });

        return { [Op.and]: conditions };
    }
}

module.exports = GpuRepository;
