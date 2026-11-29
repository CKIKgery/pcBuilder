const { UnauthorizedError, ForbiddenError } = require("../errors");
const { verifyToken } = require("../utilities/authUtils");

function isUserLoggedIn(req, res, next)
{
    const { token } = req.cookies || {};

    if(!token) throw new UnauthorizedError();

    req.user = verifyToken(token);

    next();
}

function isUserAdmin(req, res, next)
{

    if(!req.user || req.user.role !== "ADMIN") throw new ForbiddenError("You must be an admin to use this feature");

    next();
}

module.exports =
{
    isUserLoggedIn,
    isUserAdmin,
}
