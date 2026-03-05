import { StatusCodes } from "http-status-codes";

class ErrorHandler extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}
export const errorMiddleware = (err, req, res, next) => {
    err.message = err.message || "Internal Server Error";
    err.statusCode = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
    if(err.code === 11000){
        const message = `Duplicate ${Object.keys(err.keyValue)} entered`;
        err = new ErrorHandler(message, StatusCodes.BAD_REQUEST);
    }
    if(err.name === "JsonWebTokenError"){   
        const message = "JSON Web Token is invalid. Try Again!!!";
        err = new ErrorHandler(message, StatusCodes.BAD_REQUEST);
    }
    if(err.name === "TokenExpiredError"){   
        const message = "JSON Web Token is expired. Try Again!!!";
        err = new ErrorHandler(message, StatusCodes.BAD_REQUEST );
    }
     if(err.name === "CastError"){   
        const message = "Invalid Cast Error.";
        err = new ErrorHandler(message, StatusCodes.BAD_REQUEST);
    }
    const errorMessage = err.errors ? Object.values(err.errors).map((value) => value.message).join(" ") : err.message;
    res.status(err.statusCode).json({
      success: false,
      message: errorMessage,
    });
};
export default ErrorHandler;
