import { Request, Response } from 'express';
import { PaymentService } from '../services/payment.service';
import { formatResponse } from '../utils/response';

const service = new PaymentService();

export class PaymentController {
    static request = (req: Request, res: Response) => {
        try {
            const pay = service.requestPayment(req.body.orderId, req.body.paymentMethod);
            formatResponse(res, 201, "Payment requested", pay);
        } catch(e: any) {
            formatResponse(res, 400, e.message);
        }
    };

    static confirm = (req: Request, res: Response) => {
        const pay = service.confirm(req.params.id);
        if(!pay) return formatResponse(res, 404, "Payment not found");
        formatResponse(res, 200, "Payment confirmed", pay);
    };

    static fail = (req: Request, res: Response) => {
        const pay = service.fail(req.params.id);
        if(!pay) return formatResponse(res, 404, "Payment not found");
        formatResponse(res, 200, "Payment failed", pay);
    };

    static getByOrderId = (req: Request, res: Response) => {
        formatResponse(res, 200, "Payments retrieved", service.getByOrderId(req.params.orderId));
    };

    static getAll = (req: Request, res: Response) => {
        formatResponse(res, 200, "All payments retrieved", service.getAll());
    };
}