const EntityService = require("./EntityService");

const { Validator, parseId } = require("../utilities/validator");
const { BadRequestError } = require("../errors");


class CaseService extends EntityService
{
    constructor({ formFactorRepository, ...options })
    {
        super(options);

        this.formFactorRepository = formFactorRepository;
    }

    async create(body)
    {
        const formFactorIds = await this.parseFormFactorIds(body ? body.form_factor_ids : undefined, { required: true });

        const created = await super.create(body);

        await this.repository.setFormFactors(created.id, formFactorIds);

        return await this.getById(created.id);
    }

    async update(id, body)
    {
        id = parseId(id);

        if(!body || typeof body !== "object" || Array.isArray(body)) throw new BadRequestError("Request body is missing or invalid");

        const formFactorIds = body.form_factor_ids === undefined ? undefined : await this.parseFormFactorIds(body.form_factor_ids);

        const hasOwnFields = Object.keys(this.fields).some(field => body[field] !== undefined);

        if(hasOwnFields) await super.update(id, body);

        else await this.getById(id);

        if(formFactorIds) await this.repository.setFormFactors(id, formFactorIds);

        return await this.getById(id);
    }

    async parseFormFactorIds(raw, { required = false } = {})
    {
        const validator = new Validator("Case data is invalid");

        if(raw === undefined || raw === null)
        {
            if(required) validator.add("form_factor_ids", "form_factor_ids is required");

            validator.throwIfInvalid();

            return undefined;
        }

        if(!Array.isArray(raw) || raw.length === 0)
        {
            validator.add("form_factor_ids", "form_factor_ids must be a non-empty array");

            validator.throwIfInvalid();
        }

        const ids = [ ...new Set(raw.map(value => validator.int("form_factor_ids", value, { min: 1 }))) ];

        validator.throwIfInvalid();

        const existing = await this.formFactorRepository.findAll({ where: { id: ids } });

        if(existing.length !== ids.length) validator.add("form_factor_ids", "form_factor_ids: at least one form factor does not exist");

        validator.throwIfInvalid();

        return ids;
    }
}

module.exports = CaseService;
