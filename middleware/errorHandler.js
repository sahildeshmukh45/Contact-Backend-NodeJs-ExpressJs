import ERROR_CODES from "../utility/constants.js";

const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode || ERROR_CODES.INTERNAL_SERVER_ERROR;

    let errorResponse = {
        success: false,
        message: err.message || "Something went wrong",
        stack: process.env.NODE_ENV === "production" ? null : err.stack
    };

    switch (statusCode) {
        case ERROR_CODES.VALIDATION_ERROR: 
            errorResponse.title = "Validation Error";
            break;

        case ERROR_CODES.UNAUTHORIZED:
            errorResponse.title = "Unauthorized";
            break;

        case ERROR_CODES.FORBIDDEN:
            errorResponse.title = "Forbidden";
            break;

        case ERROR_CODES.NOT_FOUND:
            errorResponse.title = "Not Found";
            break;

        case ERROR_CODES.CONFLICT:
            errorResponse.title = "Conflict";
            break;

        case ERROR_CODES.SERVER_ERROR:
        default:
            errorResponse.title = "Internal Server Error";
            break;
    }

    return res.status(statusCode).json(errorResponse);
};

export default errorHandler;
