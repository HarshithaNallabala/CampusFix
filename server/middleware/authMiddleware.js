
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  let token;

  // Check whether authorization header exists
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Extract token
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user information to request
      req.user = decoded;

      // Continue to the next middleware or route
      next();

    } catch (error) {
      return res.status(401).json({
        message: "Not authorized, invalid token",
      });
    }
  } else {
    return res.status(401).json({
      message: "Not authorized, no token provided",
    });
  }
};


const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "You do not have permission to access this resource",
      });
    }

    next();
  };
};


module.exports = { protect, authorizeRoles };


