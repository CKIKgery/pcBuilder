const { sendSuccess } = require("../utilities/responseUtils");

/**
 * Egy egyszerű CRUD controller egy EntityService-hez.
 * A frontend minden végponton ugyanazt a válaszformátumot kapja:
 * { success, message?, data, meta? }
 */
function createCrudController(service, { name })
{
    async function getAll(req, res, next)
    {
        const { rows, count, page, limit } = await service.getAll(req.query);

        sendSuccess(res,
        {
            data: rows,
            meta: { total: count, page, limit, pages: Math.ceil(count / limit) },
        });
    }

    async function getById(req, res, next)
    {
        sendSuccess(res, { data: await service.getById(req.params.id) });
    }

    async function create(req, res, next)
    {
        const created = await service.create(req.body || {});

        sendSuccess(res, { status: 201, message: `${name} created successfully`, data: created });
    }

    async function update(req, res, next)
    {
        const updated = await service.update(req.params.id, req.body || {});

        sendSuccess(res, { message: `${name} updated successfully`, data: updated });
    }

    async function remove(req, res, next)
    {
        const deleted = await service.remove(req.params.id);

        sendSuccess(res, { message: `${name} deleted successfully`, data: deleted });
    }

    return { getAll, getById, create, update, remove };
}

module.exports = createCrudController;
