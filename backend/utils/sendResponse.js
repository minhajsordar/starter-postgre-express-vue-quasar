// Uniform API envelope. Every controller responds through this.
const sendResponse = (res, data) => {
  res.status(data.statusCode).json({
    statusCode: data.statusCode,
    success: data.success,
    message: data.message || null,
    metadata: data.metadata || null,
    data: data.data || null,
    errors: data.errors || null,
  });
};

export default sendResponse;
