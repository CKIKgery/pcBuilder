const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");
const { UnauthorizedError } = require("../errors");

function hashPassword(password)
{
    const salt = 10;

    return bcrypt.hashSync(password, salt);
}

function checkPassword(password, hashedPassword)
{
    return bcrypt.compareSync(password, hashedPassword);
}

function generateToken(data)
{
    return jwt.sign(data, process.env.JWT_SECRET, { expiresIn: "1d" });
}

function verifyToken(token)
{
    try
    {
        return jwt.verify(token, process.env.JWT_SECRET);
    }
    catch(error)
    {
        throw new UnauthorizedError("Invalid or expired token");
    }
}

function setCookie({ data, key }, req, res, next)
{
    res.cookie(key, data,
    {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 24 * 60 * 60 * 1000,
    });
}

module.exports =
{
    hashPassword,
    checkPassword,
    generateToken,
    verifyToken,
    setCookie,
}
