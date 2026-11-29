const { ConflictError, NotFoundError, UnauthorizedError, ForbiddenError, BadRequestError } = require("../errors");

const { hashPassword, checkPassword } = require("../utilities/authUtils");
const { Validator, parseId, parseListQuery } = require("../utilities/validator");

const ROLES = [ "USER", "ADMIN" ];

class UserService
{
    constructor(repository)
    {
        /**
         * @type { import("../repositories/UserRepository"); }
         */
        this.repository = repository;
    }

    toPublic(user)
    {
        return { id: user.id, email: user.email, role: user.role };
    }

    async getUsers(query = {})
    {
        const options = parseListQuery(query, [ "id", "email", "role" ]);

        const { rows, count } = await this.repository.search(options);

        return { rows, count, page: options.page, limit: options.limit };
    }

    async getUser(id)
    {
        const user = await this.repository.findById(parseId(id));

        if(!user) throw new NotFoundError("User not found");

        return user;
    }


    async register(body)
    {
        return await this.createUser({ ...(body || {}), role: undefined });
    }

    async createUser(body)
    {
        const data = this.validate(body, { partial: false });

        if(await this.repository.findByEmail(data.email)) throw new ConflictError("This email is already registered");

        const created = await this.repository.create(
        {
            email: data.email,
            password_hash: hashPassword(data.password),
            role: data.role || "USER",
        });

        return this.toPublic(created);
    }

    async updateUser(id, body, requester = null)
    {
        id = parseId(id);

        await this.getUser(id);

        const data = this.validate(body, { partial: true });

        if(data.role && requester && requester.role !== "ADMIN") throw new ForbiddenError("Only an admin can change the role");

        const changes = {};

        if(data.email)
        {
            const existing = await this.repository.findByEmail(data.email);

            if(existing && existing.id !== id) throw new ConflictError("This email is already registered");

            changes.email = data.email;
        }

        if(data.password) changes.password_hash = hashPassword(data.password);

        if(data.role) changes.role = data.role;

        if(Object.keys(changes).length === 0) throw new BadRequestError("There is no valid field to update");

        await this.repository.update(id, changes);

        return await this.getUser(id);
    }

    async deleteUser(id)
    {
        id = parseId(id);

        await this.getUser(id);

        await this.repository.delete(id);

        return { id };
    }

    async login(body)
    {
        const validator = new Validator("Login data is invalid");

        const { email, password } = body || {};

        if(typeof email !== "string" || !email.trim()) validator.add("email", "email is required");

        if(typeof password !== "string" || !password) validator.add("password", "password is required");

        validator.throwIfInvalid();

        const user = await this.repository.findByEmailWithPassword(email.trim().toLowerCase());


        if(!user || !checkPassword(password, user.password_hash)) throw new UnauthorizedError("Email or password is incorrect");

        return this.toPublic(user);
    }

    validate(body, { partial })
    {
        if(!body || typeof body !== "object" || Array.isArray(body)) throw new BadRequestError("Request body is missing or invalid");

        const validator = new Validator("User data is invalid");

        const data = {};

        if(body.email === undefined) { if(!partial) validator.add("email", "email is required"); }

        else data.email = validator.email("email", body.email);

        if(body.password === undefined) { if(!partial) validator.add("password", "password is required"); }


        else if(typeof body.password !== "string" || body.password.length < 8 || body.password.length > 72) validator.add("password", "password must be a string between 8 and 72 characters");

        else data.password = body.password;

        if(body.role !== undefined) data.role = validator.oneOf("role", body.role, ROLES);

        validator.throwIfInvalid({ data: { email: body.email, role: body.role } });

        return data;
    }
}

module.exports = UserService;
