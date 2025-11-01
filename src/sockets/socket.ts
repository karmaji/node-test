import {createServer} from 'http';
import {Server} from 'socket.io';
import express from 'express';
import { User } from '../models/user.model.js';

let io: Server;

export const intitSocket = (app: express.Express) => {
    const httpServer = createServer(app);
    io = new Server(httpServer, {
        cors: {
            origin: '*',
            methods: ['GET', 'POST'],
        },
    });

    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth.token;
            let jwtToken: string | null = null;
            if (typeof token === 'string') {
                jwtToken = token;
            }   else if (Array.isArray(token) && token.length > 0) {
                jwtToken = token[0];
            }
            if (!jwtToken) {
                return next(new Error('Authentication error: Token not provided'));
            }
            (socket as any).user={id: User.id, email: User.email};
            next();
        } catch (error) {
            next(new Error('Authentication error: Invalid token'));
        }
    });

    io.on('connection', (socket) => {
        console.log(`User connected: ${(socket as any).user.email}`);
        const user = (socket as any).user;
        socket.on('joinRoom', (room) => {
            socket.join(room);
            console.log(`${user.email} joined room: ${room}`);
        });
        socket.on('leaveRoom', (room) => {
            socket.leave(room);
            console.log(`${user.email} left room: ${room}`);
        });
        socket.on('message', (msg) => {
            console.log(`Message from ${user.email}: ${msg}`);
            io.emit('message', { user: user.email, message: msg });
        });
        socket.on('disconnect', () => {
            console.log(`User disconnected: ${user.email}`);
        });

    });
};


