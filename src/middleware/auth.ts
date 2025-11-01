import type { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt.js";
import { User } from "../models/user.model.js";

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authorization header missing or malformed' });
    }
    const token = authHeader.split(' ')[1] || "";
    const payload = verifyToken(token);
    if (!payload) {
        return res.status(401).json({ message: 'Invalid token' });
    }
    const userId = (payload as any).userId;
    const user = await User.findByPk(userId);
    if (!user) {
        return res.status(401).json({ message: 'User not found' });
    }
    req.user = { id: user.id, email: user.email };
    next();
};