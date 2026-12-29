import jwt from "jsonwebtoken";


export const authenticate = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {

        return res.status(401).json({
            error: "Authorization header is required"
        });

    }

    const token = authHeader.split(" ")[1];

    if (!token) {

        return res.status(401).json({
            error: "Token is required"
        });

    }

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            error: "Invalid or expired token"
        });

    }

};


export const authMiddleware = (req, res, next) => {

    if (!req.user) {

        return res.status(401).json({
            error: "Invalid credentials"
        });

    }

    next();

};

export const roleCheck = (req, res, next) => {

    if (req.user.role !== "admin") {

        return res.status(403).json({
            error: "Insufficient permissions"
        });

    }

    next();

};