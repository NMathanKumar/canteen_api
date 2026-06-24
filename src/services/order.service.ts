import { BaseRepository } from '../repositories/base.repository';
import { Order } from '../models/types';
import { CartService } from './cart.service';
import { v4 as uuidv4 } from 'uuid';

export class OrderService {
    private repo = new BaseRepository<Order>('orders.json');
    private cartService = new CartService();

    placeOrder(userId: string) {
        const cart = this.cartService.getCart(userId);
        if(!cart || cart.items.length === 0) throw new Error("Cart is empty");

        const order: Order = {
            orderId: uuidv4(),
            userId,
            items: [...cart.items],
            totalAmount: cart.totalAmount,
            paymentStatus: 'PENDING',
            orderStatus: 'PLACED',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        const orders = this.repo.readAll();
        orders.push(order);
        this.repo.writeAll(orders);
        this.cartService.clearCart(userId);
        return order;
    }

    getAll() { return this.repo.readAll(); }
    
    getById(id: string) { return this.repo.readAll().find(o => o.orderId === id) || null; }

    updateStatus(id: string, status: any) {
        let orders = this.repo.readAll();
        let idx = orders.findIndex(o => o.orderId === id);
        if(idx === -1) return null;
        orders[idx].orderStatus = status;
        orders[idx].updatedAt = new Date().toISOString();
        this.repo.writeAll(orders);
        return orders[idx];
    }
    
    updatePaymentStatus(id: string, status: any) {
        let orders = this.repo.readAll();
        let idx = orders.findIndex(o => o.orderId === id);
        if(idx !== -1) {
             orders[idx].paymentStatus = status;
             this.repo.writeAll(orders);
        }
    }
}