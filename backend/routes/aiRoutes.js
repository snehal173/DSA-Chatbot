import express from 'express';
import { getResult } from '../controller/ai_controller.js';
const router=express.Router();

router.post('/generate',getResult);

export default router;