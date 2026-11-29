const { sendSuccess } = require("../utilities/responseUtils");

// req.user csak akkor van, ha a végpont már be van kötve az isUserLoggedIn middleware-be
module.exports = ({ configurationService }) =>
{
    async function getConfigurations(req, res, next)
    {
        const { rows, count, page, limit } = await configurationService.getConfigurations(req.query, req.user);

        sendSuccess(res, { data: rows, meta: { total: count, page, limit, pages: Math.ceil(count / limit) } });
    }

    async function getConfiguration(req, res, next)
    {
        sendSuccess(res, { data: await configurationService.getConfiguration(req.params.id, req.user) });
    }

    async function createConfiguration(req, res, next)
    {
        const created = await configurationService.createConfiguration(req.body || {}, req.user);

        sendSuccess(res, { status: 201, message: "Configuration created successfully", data: created });
    }

    async function updateConfiguration(req, res, next)
    {
        const updated = await configurationService.updateConfiguration(req.params.id, req.body || {}, req.user);

        sendSuccess(res, { message: "Configuration updated successfully", data: updated });
    }

    async function deleteConfiguration(req, res, next)
    {
        const deleted = await configurationService.deleteConfiguration(req.params.id, req.user);

        sendSuccess(res, { message: "Configuration deleted successfully", data: deleted });
    }

    async function getCompatibleParts(req, res, next)
    {
        const { rows, count, page, limit } = await configurationService.getCompatibleParts(req.params.id, req.params.type, req.query, req.user);

        sendSuccess(res, { data: rows, meta: { total: count, page, limit, pages: Math.ceil(count / limit) } });
    }

    return { getConfigurations, getConfiguration, createConfiguration, updateConfiguration, deleteConfiguration, getCompatibleParts };
}
