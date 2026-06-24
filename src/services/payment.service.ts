import { BaseRepository } from '../repositories/base.repository';
import { Payment } from '../models/types';
import { OrderService } from './order.service';
import { v4 as uuidv4 } from 'uuid';

export class PaymentService {
    private repo = new BaseRepository<Payment>('payments.json');
    private orderService = new OrderService();

    requestPayment(orderId: string, paymentMethod: string) {
        const order = this.orderService.getById(orderId);
        if(!order) throw new Error("Order not found");

        const payment: Payment = {
            paymentId: uuidv4(),
            orderId,
            userId: order.userId,
            amount: order.totalAmount,
            paymentMethod,
            transactionId: 'TXN'+Math.floor(Math.random()*1000000),
            paymentStatus: 'PENDING',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        const payments = this.repo.readAll();
        payments.push(payment);
        this.repo.writeAll(payments);
        return payment;
    }

    confirm(paymentId: string) {
        let payments = this.repo.readAll();
        let idx = payments.findIndex(p => p.paymentId === paymentId);
        if(idx === -1) return null;
        payments[idx].paymentStatus = 'SUCCESS';
        this.repo.writeAll(payments);
        this.orderService.updatePaymentStatus(payments[idx].orderId, 'SUCCESS');
        return payments[idx];
    }

    fail(paymentId: string) {
        let payments = this.repo.readAll();
        let idx = payments.findIndex(p => p.paymentId === paymentId);
        if(idx === -1) return null;
        payments[idx].paymentStatus = 'FAILED';
        this.repo.writeAll(payments);
        this.orderService.updatePaymentStatus(payments[idx].orderId, 'FAILED');
        return payments[idx];
    }
    
    getByOrderId(orderId: string) {
        return this.repo.readAll().filter(p => p.orderId === orderId);
    }

    getAll() {
        return this.repo.readAll();
    }
}