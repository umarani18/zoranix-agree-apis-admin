const jwt = require("jsonwebtoken");
require("dotenv").config(); // Load environment variables

const authMiddleware = (req, res, next) => {
    const { access_token: token, usr_id } = req.headers;

    if (!token || !usr_id) {
        return res.status(401).json({
            statusCode: 401, message: !token  ? "Access Denied. No token provided."  : "Access Denied. Can't find user.",
        });
    }

    try {
        const cleanedToken = token.replace(/^Bearer\s+/i, "");
        const decoded = jwt.verify(cleanedToken, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({
            statusCode: 401,
            message: "Token expired or invalid. Please login again.",
        });
    }
};

module.exports = authMiddleware;
