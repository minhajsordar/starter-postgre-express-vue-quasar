import jwt from "jsonwebtoken";
import userService from "../modules/user/user-service.js";

// Verify the Bearer JWT, load the user, and attach { userId, user } to req.decoded.
// Use as route guard: router.get("/", protect, handler)
export const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }
  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userService.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: "Not authorized, user gone" });
    }
    delete user.password; // never carry the hash around
    req.decoded = { userId: user.id, user };
    next();
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
};
