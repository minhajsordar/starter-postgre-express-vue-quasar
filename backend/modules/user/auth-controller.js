import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";
import asyncHandler from "../../middleware/asyncHandler.js";
import sendResponse from "../../utils/sendResponse.js";
import userService, {
  hashPassword,
  verifyPassword,
} from "./user-service.js";

const signToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "30d" });

const publicUser = (u) => ({
  id: u.id,
  name: u.name,
  email: u.email,
  role: u.role,
});

// @desc Register a new user
// @route POST /api/user/auth/register
const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return sendResponse(res, {
      statusCode: StatusCodes.BAD_REQUEST,
      success: false,
      message: "name, email and password are required",
    });
  }
  const exists = await userService.findByEmail(email);
  if (exists) {
    return sendResponse(res, {
      statusCode: StatusCodes.CONFLICT,
      success: false,
      message: "Email already registered",
    });
  }
  const user = await userService.create({
    name,
    email,
    password: await hashPassword(password),
  });
  sendResponse(res, {
    statusCode: StatusCodes.CREATED,
    success: true,
    message: "Registered successfully",
    data: { user: publicUser(user), token: signToken(user.id) },
  });
});

// @desc Login
// @route POST /api/user/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await userService.findByEmail(email || "");
  if (!user || !(await verifyPassword(password || "", user.password))) {
    return sendResponse(res, {
      statusCode: StatusCodes.UNAUTHORIZED,
      success: false,
      message: "Invalid email or password",
    });
  }
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: "Logged in",
    data: { user: publicUser(user), token: signToken(user.id) },
  });
});

// @desc Validate token / return current user
// @route POST /api/user/auth/validate  (protected)
const validate = asyncHandler(async (req, res) => {
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: "Valid",
    data: { user: publicUser(req.decoded.user) },
  });
});

export { register, login, validate };
