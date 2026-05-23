import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
  let token;

  // Check token exists
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {

    try {
      // Get token
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(
        token,
        "secretkey"
      );

      // Get user
      req.user = await User.findById(decoded.id).select("-password");

      next();

    } catch (error) {
      res.status(401).json({
        message: "Not authorized",
      });
    }

  } else {
    res.status(401).json({
      message: "No token found",
    });
  }
};

export default protect;