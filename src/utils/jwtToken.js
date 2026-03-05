import { config } from "../config/index.js";

export const generateToken = (user, message, statusCode, res) => {
  const token = user.generateJsonWebToken();

  const cookieOptions = {
    expires: new Date(
      Date.now() + config.get("cookieExpires") * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
    secure: config.get("nodeEnv") === "production",
    sameSite: "strict",
  };

  res.status(statusCode).cookie("token", token, cookieOptions).json({
    success: true,
    message,
    token,
    user,
  });
};