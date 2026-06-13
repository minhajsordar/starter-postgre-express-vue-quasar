import { StatusCodes } from "http-status-codes";
import asyncHandler from "../../middleware/asyncHandler.js";
import sendResponse from "../../utils/sendResponse.js";
import itemService from "./item-service.js";

// @desc List items
// @route GET /api/item
const getItems = asyncHandler(async (req, res) => {
  const items = await itemService.list(req.decoded.userId, req.query.search);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: "Items retrieved",
    data: items,
  });
});

// @desc Get item by id
// @route GET /api/item/:id
const getItemById = asyncHandler(async (req, res) => {
  const item = await itemService.getById(req.decoded.userId, req.params.id);
  if (!item) {
    return sendResponse(res, {
      statusCode: StatusCodes.NOT_FOUND,
      success: false,
      message: "Item not found",
    });
  }
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: "Item retrieved",
    data: item,
  });
});

// @desc Create item
// @route POST /api/item
const createItem = asyncHandler(async (req, res) => {
  const { name, description, price } = req.body;
  if (!name) {
    return sendResponse(res, {
      statusCode: StatusCodes.BAD_REQUEST,
      success: false,
      message: "name is required",
    });
  }
  const item = await itemService.create({
    name,
    description,
    price,
    userId: req.decoded.userId,
  });
  sendResponse(res, {
    statusCode: StatusCodes.CREATED,
    success: true,
    message: "Item created",
    data: item,
  });
});

// @desc Update item
// @route PUT /api/item/:id
const updateItem = asyncHandler(async (req, res) => {
  const { name, description, price } = req.body;
  const fields = {};
  if (name !== undefined) fields.name = name;
  if (description !== undefined) fields.description = description;
  if (price !== undefined) fields.price = price;

  const item = await itemService.update(
    req.decoded.userId,
    req.params.id,
    fields
  );
  if (!item) {
    return sendResponse(res, {
      statusCode: StatusCodes.NOT_FOUND,
      success: false,
      message: "Item not found",
    });
  }
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: "Item updated",
    data: item,
  });
});

// @desc Delete item
// @route DELETE /api/item/:id
const deleteItem = asyncHandler(async (req, res) => {
  const item = await itemService.remove(req.decoded.userId, req.params.id);
  if (!item) {
    return sendResponse(res, {
      statusCode: StatusCodes.NOT_FOUND,
      success: false,
      message: "Item not found",
    });
  }
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: "Item deleted",
  });
});

export { getItems, getItemById, createItem, updateItem, deleteItem };
