import { Request, Response } from 'express';
import { CartService } from '../services/cart.service';
import { formatResponse } from '../utils/response';

const service = new CartService();

export class CartController {
    static get = (req: Request, res: Response) => {
        const cart = service.getCart(req.query.userId as string);
        formatResponse(res, 200, "Cart retrieved", cart || {});
    };

    static add = (req: Request, res: Response) => {
        try {
            const { userId, foodId, quantity } = req.body;
            if(!userId || !foodId || !quantity) return formatResponse(res, 400, "Missing parameters");
            const cart = service.addToCart(userId, foodId, parseInt(quantity));
            formatResponse(res, 200, "Item added to cart", cart);
        } catch(e: any) {
            formatResponse(res, 400, e.message);
        }
    };

    static remove = (req: Request, res: Response) => {
        const cart = service.removeItem(req.query.userId as string, req.params.itemId);
        formatResponse(res, 200, "Item removed", cart);
    };

    static clear = (req: Request, res: Response) => {
        service.clearCart(req.query.userId as string);
        formatResponse(res, 200, "Cart cleared");
    };
}