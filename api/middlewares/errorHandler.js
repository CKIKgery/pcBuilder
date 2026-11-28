const { NotFoundError, BadRequestError, AppError } = require("../errors");

function notFound(req, res, next)
{
    throw new NotFoundError("The specified endpoint can not be found");
}

function showError(error, req, res, next)
{
   
    if(error.type === "entity.parse.failed") error = new BadRequestError("Invalid JSON in request body");

    
    if(!(error instanceof AppError))
    {
        console.error(error);

        error = new AppError("Unexpected server error", { details: { message: error.message } });
    }

    const body =
    {
        success: false,
        status: error.status,
        message: error.message,
    };


    if(Array.isArray(error.errors) && error.errors.length > 0)
    {
        body.errors = error.errors.map(e => ({ field: e.field, message: e.message }));
    }

  
    if(process.env.NODE_ENV !== "production")
    {
        body.details = error.details;
        body.stack = error.stack;
    }

    res.status(error.status).json(body);
}

module.exports =
[
    notFound,
    showError,
];
