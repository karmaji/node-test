import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET as string;
const EXPIRES_IN = '1h';

export const signToken = (payload: object): string => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: EXPIRES_IN });
}

export const verifyToken = (token: string): object | string => {
    return jwt.verify(token, JWT_SECRET);
}