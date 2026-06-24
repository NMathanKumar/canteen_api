import { Router } from 'express';
import { PaymentController } from '../controllers/payment.controller';

const router = Router();
router.get('/', PaymentController.getAll);
router.post('/request', PaymentController.request);
router.post('/:id/confirm', PaymentController.confirm);
router.post('/:id/fail', PaymentController.fail);
router.get('/order/:orderId', PaymentController.getByOrderId);

export default router;