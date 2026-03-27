import jwt from "jsonwebtoken";
import {JWT_SECRET} from '../config/env.js';
import User from '../models/user.model.js'
// Change (err, req, res, next) to (req, res, next)
const authorize = async (req, res, next) => {
    try {
        let token;

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "No token provided, access denied"
            });
        }

        const decoded = jwt.verify(token, JWT_SECRET);

        const user = await User.findById(decoded.userId).select('-password');

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User no longer exists"
            });
        }

        req.user = user;
        
        // Now 'next' will be a real function and this will work!
        next();

    } catch (error) {
        // It's better to log the error for debugging
        console.error("Auth Middleware Error:", error.message);
        
        res.status(401).json({
            success: false,
            message: "Unauthorized access - Invalid or expired token"
        });
    }
}
export {authorize}