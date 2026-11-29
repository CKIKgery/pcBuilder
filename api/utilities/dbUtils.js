const { AppError, DbError, ConflictError, BadRequestError, ValidationError } = require("../errors");


function toAppError(error)
{
    if(error instanceof AppError) return error;

    switch(error.name)
    {
        case "SequelizeUniqueConstraintError":
        {
            const fields = Object.keys(error.fields || {}).join(", ");

            return new ConflictError(`A record with this ${fields || "value"} already exists`);
        }

        case "SequelizeForeignKeyConstraintError":
        {
         
            if(error.parent && error.parent.errno === 1451) return new ConflictError("This record is still in use, it can not be deleted");

            return new BadRequestError("A referenced record does not exist");
        }

        case "SequelizeValidationError":
        {
            const validationError = new ValidationError("Validation failed");

            validationError.errors = error.errors.map(e =>
            {
                const badRequest = new BadRequestError(e.message);

                badRequest.field = e.path;

                return badRequest;
            });

            return validationError;
        }

        default:
        {
            console.error(error);

            return new DbError("Database error", { details: { message: error.message } });
        }
    }
}

module.exports = { toAppError };
