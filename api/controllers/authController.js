const { UnauthorizedError } = require("../errors");
const { generateToken, verifyToken, setCookie } = require("../utilities/authUtils");
const { sendSuccess } = require("../utilities/responseUtils");

module.exports = ({ userService }) =>
{
    async function register(req, res, next)
    {
        const user = await userService.register(req.body || {});

        // Regisztráció után rögtön be is léptetjük
        setCookie({ data: generateToken(user), key: "token" }, req, res, next);

        sendSuccess(res, { status: 201, message: "Registration successful", data: user });
    }

    async function login(req, res, next)
    {
        const user = await userService.login(req.body || {});

        setCookie({ data: generateToken(user), key: "token" }, req, res, next);

        sendSuccess(res, { message: "Login successful", data: user });
    }

    function logout(req, res, next)
    {
        res.clearCookie("token");

        sendSuccess(res, { message: "Logout successful" });
    }

    function getAuthStatus(req, res, next)
    {
        const { token } = req.cookies || {};

        if(!token) throw new UnauthorizedError("User is not logged in");

        const { id, email, role } = verifyToken(token);

        sendSuccess(res, { data: { id, email, role } });
    }

    return { register, login, logout, getAuthStatus };
}
