const { NotFoundError, ForbiddenError, BadRequestError, ValidationError } = require("../errors");

const { Validator, parseId, parseListQuery } = require("../utilities/validator");
const { checkCompatibility, estimatePowerWatt, recommendedPsuWatt } = require("../utilities/compatibility");


const PARTS =
{
    cpu_id: { type: "cpu", key: "cpu", label: "processor" },
    motherboard_id: { type: "motherboard", key: "motherboard", label: "motherboard" },
    ram_id: { type: "ram", key: "ram", label: "memory" },
    gpu_id: { type: "gpu", key: "gpu", label: "graphics card" },
    psu_id: { type: "psu", key: "psu", label: "power supply" },
    case_id: { type: "case", key: "pcCase", label: "case" },
};

class ConfigurationService
{
    /**
     * @param { { repository, userRepository, partServices } } dependencies
      */
    constructor({ repository, userRepository, partServices })
    {
        /**
         * @type { import("../repositories/ConfigurationRepository"); }
         */
        this.repository = repository;

        this.userRepository = userRepository;
        this.partServices = partServices;
    }

    assertAccess(configuration, requester)
    {
        if(requester && requester.role !== "ADMIN" && requester.id !== configuration.user_id) throw new ForbiddenError("This configuration belongs to another user");
    }

    async loadConfiguration(id)
    {
        const configuration = await this.repository.findById(parseId(id));

        if(!configuration) throw new NotFoundError("Configuration not found");

        return configuration;
    }

   



    partsOf(configuration)
    {
        const parts = {};

        for(const { key } of Object.values(PARTS))
        {

            const source = key === "pcCase" ? "case" : key;



            if(configuration[source]) parts[key] = configuration[source];
        }



        return parts;
    }

   
    present(configuration)
    {
        const parts = this.partsOf(configuration);

        const issues = checkCompatibility(parts);

        const totalPrice = Object.values(parts).reduce((sum, part) => sum + Number(part.price), 0);

        return {
            ...configuration.toJSON(),

            summary:
            {
                total_price: Math.round(totalPrice * 100) / 100,
                part_count: Object.keys(parts).length,
                is_complete: Object.keys(parts).length === Object.keys(PARTS).length,
                estimated_power_watt: estimatePowerWatt(parts),
                recommended_psu_watt: recommendedPsuWatt(parts),

                compatibility: { compatible: issues.length === 0, issues },
            },
        };
    }

    async getConfigurations(query = {}, requester = null)
    {
        const options = parseListQuery(query, [ "id", "name", "created_at" ]);

        const where = {};

        

        if(requester && requester.role !== "ADMIN") where.user_id = requester.id;

        else if(query.user_id !== undefined) where.user_id = parseId(query.user_id, "user_id");


        const { rows, count } = await this.repository.search({ ...options, where });



        return { rows: rows.map(row => this.present(row)), count, page: options.page, limit: options.limit };
    }

    async getConfiguration(id, requester = null)
    {
        const configuration = await this.loadConfiguration(id);

        this.assertAccess(configuration, requester);

        return this.present(configuration);
    }

    async createConfiguration(body, requester = null)
    {
        if(!body || typeof body !== "object" || Array.isArray(body)) throw new BadRequestError("Request body is missing or invalid");

        const validator = new Validator("Configuration data is invalid");

        let name;

        if(body.name === undefined) validator.add("name", "name is required");

        else name = validator.string("name", body.name, { max: 100 });

        
        let userId;

        if(requester) userId = requester.id;

        else if(body.user_id === undefined) validator.add("user_id", "user_id is required");

        else userId = validator.int("user_id", body.user_id, { min: 1 });

        validator.throwIfInvalid({ data: body });

        if(!(await this.userRepository.findById(userId))) throw new BadRequestError("user_id: the referenced user does not exist");

        const partIds = this.pickPartIds(body, validator);

        validator.throwIfInvalid({ data: body });

        await this.validateParts(partIds);

        const created = await this.repository.create({ user_id: userId, name, ...partIds });

        return await this.getConfiguration(created.id, requester);
    }

    async updateConfiguration(id, body, requester = null)
    {
        if(!body || typeof body !== "object" || Array.isArray(body)) throw new BadRequestError("Request body is missing or invalid");

        const configuration = await this.loadConfiguration(id);

        this.assertAccess(configuration, requester);

        const validator = new Validator("Configuration data is invalid");

        const changes = {};

        if(body.name !== undefined) changes.name = validator.string("name", body.name, { max: 100 });

        
        Object.assign(changes, this.pickPartIds(body, validator));

        validator.throwIfInvalid({ data: body });

        if(Object.keys(changes).length === 0) throw new BadRequestError("There is no valid field to update");

        
        const finalIds = {};

        for(const field of Object.keys(PARTS)) finalIds[field] = field in changes ? changes[field] : configuration[field];

        await this.validateParts(finalIds);

        await this.repository.update(configuration.id, changes);

        return await this.getConfiguration(configuration.id, requester);
    }

    async deleteConfiguration(id, requester = null)
    {
        const configuration = await this.loadConfiguration(id);

        this.assertAccess(configuration, requester);

        await this.repository.delete(configuration.id);

        return { id: configuration.id };
    }

    
    async getCompatibleParts(id, type, query = {}, requester = null)
    {
        const configuration = await this.loadConfiguration(id);

        this.assertAccess(configuration, requester);

        const partService = this.partServices[type];

        if(!partService) throw new BadRequestError(`type must be one of: ${Object.keys(this.partServices).join(", ")}`);

        const where = partService.repository.compatibleWhere(this.partsOf(configuration));

        return await partService.getAll(query, { where });
    }

    
    pickPartIds(body, validator)
    {
        const ids = {};

        for(const field of Object.keys(PARTS))
        {
            if(body[field] === undefined) continue;

            if(body[field] === null) ids[field] = null;

            else
            {
                const value = validator.int(field, body[field], { min: 1 });

                if(value !== undefined) ids[field] = value;
            }
        }

        return ids;
    }

    
    async validateParts(partIds)
    {
        const validator = new Validator("The selected parts can not be used together");

        const parts = {};

        for(const [ field, { type, key, label } ] of Object.entries(PARTS))
        {
            if(partIds[field] === undefined || partIds[field] === null) continue;

            const part = await this.partServices[type].findOrNull(partIds[field]);

            if(!part) validator.add(field, `${field}: the selected ${label} does not exist`);

            else parts[key] = part;
        }

        validator.throwIfInvalid();

        for(const issue of checkCompatibility(parts)) validator.add(issue.field, issue.message);

        validator.throwIfInvalid();
    }
}

module.exports = ConfigurationService;
