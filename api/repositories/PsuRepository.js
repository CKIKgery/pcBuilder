const { Op } = require("sequelize");

const BaseRepository = require("./BaseRepository");
const { recommendedPsuWatt } = require("../utilities/compatibility");

class PsuRepository extends BaseRepository
{
   
    async findWithMinPower(minWatt)
    {
        return await this.findAll({ where: { power_watt: { [Op.gte]: minWatt } }, order: [ [ "price", "ASC" ] ] });
    }

    compatibleWhere({ cpu, gpu } = {})
    {
        const conditions = [];

        if(cpu || gpu) conditions.push({ power_watt: { [Op.gte]: recommendedPsuWatt({ cpu, gpu }) } });

        return { [Op.and]: conditions };
    }
}

module.exports = PsuRepository;
