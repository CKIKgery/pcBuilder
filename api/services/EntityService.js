const { NotFoundError, BadRequestError } = require("../errors");

const { Validator, parseId, parseListQuery } = require("../utilities/validator");

class EntityService
{
    constructor({ repository, label, fields, references = {} })
    {
        /**
         * @type { import("../repositories/BaseRepository"); }
         */
        this.repository = repository;

        this.label = label;
        this.fields = fields;
        this.references = references;
    }

    async getAll(query = {}, { where = {} } = {})


    {
        const options = parseListQuery(query, this.repository.sortableFields);


        const { rows, count } = await this.repository.search({ ...options, where });

        return { rows, count, page: options.page, limit: options.limit };
    }

    async getById(id)
    {
        const row = await this.repository.findById(parseId(id));

        if(!row) throw new NotFoundError(`${this.label} not found`);

        return row;
    }

 

    async findOrNull(id)
    {
        return await this.repository.findById(id);
    }

    async create(body)
    {
        const data = await this.prepare(body, { partial: false });

        const created = await this.repository.create(data);

        return await this.getById(created.id);
    }

    async update(id, body)
    {
        id = parseId(id);

        await this.getById(id);

        const data = await this.prepare(body, { partial: true });

        if(Object.keys(data).length === 0) throw new BadRequestError("There is no valid field to update");

        await this.repository.update(id, data);

        return await this.getById(id);
    }

    async remove(id)
    {
        id = parseId(id);

        await this.getById(id);

        await this.repository.delete(id);

        return { id };
    }

    

    async prepare(body, { partial })
    {
        if(!body || typeof body !== "object" || Array.isArray(body)) throw new BadRequestError("Request body is missing or invalid");

        const validator = new Validator(`${this.label} data is invalid`);

        const data = {};

        for(const [ field, rule ] of Object.entries(this.fields))
        {
            const raw = body[field];

            if(raw === undefined)
            {
                if(rule.required && !partial) validator.add(field, `${field} is required`);

                continue;
            }

            if(raw === null || raw === "")
            {
                if(rule.required) validator.add(field, `${field} can not be empty`);

                continue;
            }

            const value = validator.check(field, raw, rule);

            if(value !== undefined) data[field] = value;
        }

        validator.throwIfInvalid({ data: body });

        const referenceValidator = new Validator(`${this.label} data is invalid`);

        for(const [ field, repository ] of Object.entries(this.references))
        {
            if(data[field] === undefined) continue;

            if(!(await repository.findById(data[field]))) referenceValidator.add(field, `${field}: the referenced record does not exist`);
        }

        referenceValidator.throwIfInvalid({ data: body });

        return data;
    }
}

module.exports = EntityService;
