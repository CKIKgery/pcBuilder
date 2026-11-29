const { ValidationError, BadRequestError } = require("../errors");

function toNumber(raw)
{
    if(typeof raw === "number") return raw;

    if(typeof raw === "string" && raw.trim() !== "") return Number(raw);

    return NaN;
}


class Validator
{
    constructor(message = "Validation failed")
    {
        this.message = message;
        this.errors = [];
    }

    add(field, message)
    {
        const error = new BadRequestError(message);

        error.field = field;

        this.errors.push(error);
    }

    get isValid()
    {
        return this.errors.length === 0;
    }

    throwIfInvalid({ data } = {})
    {
        if(this.isValid) return;

        const error = new ValidationError(`${this.message} (${this.errors.length} error)`, { data });

        error.errors = this.errors;

        throw error;
    }

    string(field, raw, { min = 1, max = 255 } = {})
    {
        if(typeof raw !== "string")
        {
            this.add(field, `${field} must be a string`);

            return undefined;
        }

        const value = raw.trim();

        if(value.length < min) this.add(field, `${field} must be at least ${min} character(s) long`);

        if(value.length > max) this.add(field, `${field} must be at most ${max} characters long`);

        return value;
    }

    int(field, raw, { min, max } = {})
    {
        const value = toNumber(raw);

        if(!Number.isInteger(value))
        {
            this.add(field, `${field} must be an integer`);

            return undefined;
        }

        if(min !== undefined && value < min) this.add(field, `${field} must be at least ${min}`);

        if(max !== undefined && value > max) this.add(field, `${field} must be at most ${max}`);

        return value;
    }

    decimal(field, raw, { min = 0, max } = {})
    {
        const value = toNumber(raw);

        if(!Number.isFinite(value))
        {
            this.add(field, `${field} must be a number`);

            return undefined;
        }

        if(value < min) this.add(field, `${field} must be at least ${min}`);

        if(max !== undefined && value > max) this.add(field, `${field} must be at most ${max}`);

        return Math.round(value * 100) / 100;
    }

    oneOf(field, raw, list)
    {
        if(!list.includes(raw))
        {
            this.add(field, `${field} must be one of: ${list.join(", ")}`);

            return undefined;
        }

        return raw;
    }

    email(field, raw)
    {
        const value = this.string(field, raw, { max: 255 });

        if(value !== undefined && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) this.add(field, `${field} must be a valid email address`);

        return value === undefined ? undefined : value.toLowerCase();
    }

    check(field, raw, rule = {})
    {
        switch(rule.type)
        {
            case "string": return this.string(field, raw, rule);
            case "int": return this.int(field, raw, rule);
            case "decimal": return this.decimal(field, raw, rule);
            default: return raw;
        }
    }
}


function parseId(value, field = "id")
{
    const id = toNumber(value);

    if(!Number.isInteger(id) || id < 1) throw new BadRequestError(`${field} must be a positive integer`);

    return id;
}


function parseListQuery(query = {}, sortable = [ "id" ])
{
    const v = new Validator("Invalid query parameters");

    const options = { page: 1, limit: 20, sortBy: "id", order: "ASC" };

    if(query.page !== undefined)
    {
        const page = v.int("page", query.page, { min: 1 });

        if(page !== undefined) options.page = page;
    }

    if(query.limit !== undefined)
    {
        const limit = v.int("limit", query.limit, { min: 1, max: 100 });

        if(limit !== undefined) options.limit = limit;
    }

    if(query.sortBy !== undefined)
    {
        const sortBy = v.oneOf("sortBy", query.sortBy, sortable);

        if(sortBy !== undefined) options.sortBy = sortBy;
    }

    if(query.order !== undefined)
    {
        const order = v.oneOf("order", String(query.order).toLowerCase(), [ "asc", "desc" ]);

        if(order !== undefined) options.order = order.toUpperCase();
    }

    if(query.search !== undefined)
    {
        const search = v.string("search", query.search, { min: 1, max: 100 });

        if(search) options.search = search;
    }

    if(query.minPrice !== undefined) options.minPrice = v.decimal("minPrice", query.minPrice);

    if(query.maxPrice !== undefined) options.maxPrice = v.decimal("maxPrice", query.maxPrice);

    if(options.minPrice !== undefined && options.maxPrice !== undefined && options.minPrice > options.maxPrice)
    {
        v.add("minPrice", "minPrice can not be greater than maxPrice");
    }

    v.throwIfInvalid();

    options.offset = (options.page - 1) * options.limit;

    return options;
}

module.exports =
{
    Validator,
    parseId,
    parseListQuery,
    toNumber,
}
