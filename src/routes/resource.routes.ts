import {Router} from "express";
import { getResources, createResource } from '../controllers/resource.controller.js';
import { authenticate } from "../middleware/auth.js";
const router = Router();

router.post('/create', authenticate, createResource);
router.get('/', authenticate, getResources);

export default router;
