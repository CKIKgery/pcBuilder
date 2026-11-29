const BaseRepository = require("./BaseRepository");


const FULL_INCLUDE =
[
    { association: "user", attributes: [ "id", "email", "role" ] },
    { association: "cpu", include: [ { association: "socket" } ] },
    { association: "motherboard", include: [ { association: "socket" }, { association: "memoryType" }, { association: "formFactor" } ] },
    { association: "ram", include: [ { association: "memoryType" } ] },
    { association: "gpu" },
    { association: "psu" },
    { association: "case", include: [ { association: "formFactors", through: { attributes: [] } } ] },
];

class ConfigurationRepository extends BaseRepository
{
    constructor(model)
    {
        super(model, { include: FULL_INCLUDE });
    }

    async findByUser(userId)
    {
        return await this.findAll({ where: { user_id: userId }, order: [ [ "created_at", "DESC" ] ] });
    }
}

module.exports = ConfigurationRepository;
