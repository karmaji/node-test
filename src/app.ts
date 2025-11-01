import express from 'express';
import cors from 'cors';
import {json } from 'body-parser';
const app = express();
import authRoutes from './routes/auth.routes.js';
import resourceRoutes from './routes/resource.routes.js';

app.use(cors());
app.use(json());

app.use('/auth', authRoutes);
app.use('/resources', resourceRoutes);

export default app;