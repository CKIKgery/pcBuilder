const BaseRepository = require("./BaseRepository");

class UserRepository extends BaseRepository
{
    constructor(model)
    {
        super(model, { searchField: "email" });
    }

   
    async findByEmail(email)
    {
        return await this.run(() => this.model.findOne({ where: { email } }));
    }

   
    async findByEmailWithPassword(email)
    {
        return await this.run(() => this.model.unscoped().findOne({ where: { email } }));
    }
}

module.exports = UserRepository;
