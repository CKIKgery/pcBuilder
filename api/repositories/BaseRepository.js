const { Op } = require("sequelize");

const { toAppError } = require("../utilities/dbUtils");


class BaseRepository
{
    constructor(model, { include = [], searchField = "name" } = {})
    {
        this.model = model;
        this.include = include;
        this.searchField = searchField;
    }

    
    get sortableFields()
    {
        return Object.keys(this.model.rawAttributes);
    }

    async run(callback)
    {
        try
        {
            return await callback();
        }
        catch(error)
        {
            throw toAppError(error);
        }
    }

   
    async search({ search, minPrice, maxPrice, sortBy = "id", order = "ASC", limit = 20, offset = 0, where = {} } = {})
    {
        const conditions = [ where ];

        if(search) conditions.push({ [this.searchField]: { [Op.like]: `%${search}%` } });

        if(this.model.rawAttributes.price)
        {
            if(minPrice !== undefined) conditions.push({ price: { [Op.gte]: minPrice } });

            if(maxPrice !== undefined) conditions.push({ price: { [Op.lte]: maxPrice } });
        }

        return await this.run(() => this.model.findAndCountAll(
        {
            where: { [Op.and]: conditions },
            include: this.include,
            order: [ [ sortBy, order ] ],
            limit,
            offset,
            distinct: true,
        }));
    }

  
    compatibleWhere()
    {
        return {};
    }

    async findAll(options = {})
    {
        return await this.run(() => this.model.findAll({ include: this.include, ...options }));
    }

    async findById(id)
    {
        return await this.run(() => this.model.findByPk(id, { include: this.include }));
    }

    async create(data)
    {
        return await this.run(() => this.model.create(data));
    }

    async update(id, data)
    {
        const [ affectedCount ] = await this.run(() => this.model.update(data, { where: { id } }));

        return affectedCount;
    }

    async delete(id)
    {
        return await this.run(() => this.model.destroy({ where: { id } }));
    }
}

module.exports = BaseRepository;
