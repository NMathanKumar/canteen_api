import { Router } from 'express';
import { CartController } from '../controllers/cart.controller';

const router = Router();
router.get('/', CartController.get);
router.post('/', CartController.add);
router.delete('/item/:itemId', CartController.remove);
router.delete('/', CartController.clear);

export default router;