import express from 'express';
import { generateEmail, getHistory, deleteEmail, updateEmail } from '../controllers/emailController.js';

const router = express.Router();

// Public routes for AI Email Marketing Agent
router.post('/generate', generateEmail);
router.get('/history', getHistory);
router.delete('/:id', deleteEmail);
router.put('/:id', updateEmail);

export default router;
