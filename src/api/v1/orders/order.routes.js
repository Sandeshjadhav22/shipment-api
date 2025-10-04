import { Router } from 'express';
import { createOrderController } from './order.controller.js';

const router = Router();

router.post('/createOrder', createOrderController);

export default router;