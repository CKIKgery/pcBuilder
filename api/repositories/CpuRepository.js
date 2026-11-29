const { Op } = require("sequelize");

const BaseRepository = require("./BaseRepository");
const { maxTdpForPsu } = require("../utilities/compatibility");

class CpuRepository extends BaseRepository
{
    constructor(model)
    {
        super(model, { include: [ { association: "socket" } ] });
    }

   
    async findBySocket(socketId)
    {
        return await this.findAll({ where: { socket_id: socketId }, order: [ [ "price", "ASC" ] ] });
    }

   
    compatibleWhere({ motherboard, gpu, psu } = {})
    {
        const conditions = [];

        if(motherboard) conditions.push({ socket_id: motherboard.socket_id });

        if(psu) conditions.push({ tdp_watt: { [Op.lte]: maxTdpForPsu(psu, gpu ? gpu.tdp_watt : 0) } });

        return { [Op.and]: conditions };
    }
}

module.exports = CpuRepository;
