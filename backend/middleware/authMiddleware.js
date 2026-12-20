import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
    try {
        const token = req.cookies.token;

        if(!token) {
            return res.status(401).json({
                "message": "Please login to your account"
            })
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET_KEY
        )

        req.userId = decoded.userId;

        next();
    } catch {
        res.status(401).json({
            "message": "Invalid or expired token"
        });
    }
}