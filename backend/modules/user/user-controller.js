import { StatusCodes } from "http-status-codes";
import asyncHandler from "../../middleware/asyncHandler.js";
import sendResponse from "../../utils/sendResponse.js";
import userService from "./user-service.js";

const publicUser = (u) => ({
  id: u.id,
  name: u.name,
  email: u.email,
  role: u.role,
  createdAt: u.createdAt,
});

// @desc List users
// @route GET /api/user  (protected)
const getUsers = asyncHandler(async (req, res) => {
  const users = await userService.list();
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: "Users retrieved",
    data: users.map(publicUser),
  });
});

// @desc Get user by id
// @route GET /api/user/:id  (protected)
const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.findById(req.params.id);
  if (!user) {
    return sendResponse(res, {
      statusCode: StatusCodes.NOT_FOUND,
      success: false,
      message: "User not found",
    });
  }
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: "User retrieved",
    data: publicUser(user),
  });
});

export { getUsers, getUserById };
