import { StatusCodes } from "http-status-codes";
import { config } from "../config/index.js";
import { User } from "../models/index.js";
import { asyncHandler } from "./catchAsyncErrors.js";
import ErrorHandler from "./error.js";
import jwt from "jsonwebtoken";

export const isAuthenticated = asyncHandler(async (req, res, next) => {
    const {token} = req.cookies;
    if(!token){
        return next(new ErrorHandler("Please Login to access this resource", StatusCodes.UNAUTHORIZED));
    }
    const decoded = jwt.verify(token, config.get("jwtSecret"));
    req.user = await User.findById(decoded.id);
    next();
})