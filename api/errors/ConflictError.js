const AppError = require("./AppError");

class ConflictError extends AppError
{
    constructor(message = "The resource already exists or is still in use", options = {})
    {
        super(message, { isOperational: true, ...options, status: 409 });
    }
}

module.exports = ConflictError;
