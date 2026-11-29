const { sendSuccess } = require("../utilities/responseUtils");

module.exports = ({ userService }) =>
{
    async function getUsers(req, res, next)
    {
        const { rows, count, page, limit } = await userService.getUsers(req.query);

        sendSuccess(res, { data: rows, meta: { total: count, page, limit, pages: Math.ceil(count / limit) } });
    }

    async function getUser(req, res, next)
    {
        sendSuccess(res, { data: await userService.getUser(req.params.id) });
    }

    async function createUser(req, res, next)
    {
        sendSuccess(res, { status: 201, message: "User created successfully", data: await userService.createUser(req.body || {}) });
    }

    async function updateUser(req, res, next)
    {
        sendSuccess(res, { message: "User updated successfully", data: await userService.updateUser(req.params.id, req.body || {}, req.user) });
    }

    async function deleteUser(req, res, next)
    {
        sendSuccess(res, { message: "User deleted successfully", data: await userService.deleteUser(req.params.id) });
    }

    return { getUsers, getUser, createUser, updateUser, deleteUser };
}
