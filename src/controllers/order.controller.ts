import { Request, Response } from 'express';
import { OrderService } from '../services/order.service';
import { formatResponse } from '../utils/response';

const service = new OrderService();

export class OrderController {
    static place = (req: Request, res: Response) => {
        try {
            const order = service.placeOrder(req.body.userId);
            formatResponse(res, 201, "Order placed successfully", order);
        } catch(e: any) {
            formatResponse(res, 400, e.message);
        }
    };

    static getAll = (req: Request, res: Response) => {
        formatResponse(res, 200, "Orders retrieved", service.getAll());
    };

    static getById = (req: Request, res: Response) => {
        const order = service.getById(req.params.id);
        if(!order) return formatResponse(res, 404, "Order not found");
        formatResponse(res, 200, "Order retrieved", order);
    };

    static updateStatus = (req: Request, res: Response) => {
        const order = service.updateStatus(req.params.id, req.body.status);
        if(!order) return formatResponse(res, 404, "Order not found");
        formatResponse(res, 200, "Order status updated", order);
    };
}