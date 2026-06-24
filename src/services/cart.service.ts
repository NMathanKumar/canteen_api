import { BaseRepository } from '../repositories/base.repository';
import { Cart, CartItem, Menu } from '../models/types';
import { v4 as uuidv4 } from 'uuid';
import { MenuService } from './menu.service';

export class CartService {
    private repo = new BaseRepository<Cart>('cart.json');
    private menuService = new MenuService();

    private calculateTotals(cart: Cart) {
        cart.subtotal = cart.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        cart.tax = parseFloat((cart.subtotal * 0.05).toFixed(2)); // 5% tax
        cart.totalAmount = parseFloat((cart.subtotal + cart.tax).toFixed(2));
        cart.updatedAt = new Date().toISOString();
        return cart;
    }

    getCart(userId: string) {
        return this.repo.readAll().find(c => c.userId === userId) || null;
    }

    addToCart(userId: string, foodId: string, quantity: number) {
        let carts = this.repo.readAll();
        let cart = carts.find(c => c.userId === userId);
        
        const food = this.menuService.getById(foodId);
        if(!food) throw new Error("Food item not found in menu");

        if (!cart) {
            cart = {
                cartId: uuidv4(),
                userId,
                items: [],
                subtotal: 0, tax: 0, totalAmount: 0,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            carts.push(cart);
        }

        const existingItem = cart.items.find(i => i.foodId === foodId);
        if (existingItem) existingItem.quantity += quantity;
        else cart.items.push({ foodId, quantity, price: food.price });

        this.calculateTotals(cart);
        this.repo.writeAll(carts);
        return cart;
    }

    removeItem(userId: string, foodId: string) {
        let carts = this.repo.readAll();
        let cart = carts.find(c => c.userId === userId);
        if(!cart) return null;

        cart.items = cart.items.filter(i => i.foodId !== foodId);
        this.calculateTotals(cart);
        this.repo.writeAll(carts);
        return cart;
    }

    clearCart(userId: string) {
        let carts = this.repo.readAll();
        carts = carts.filter(c => c.userId !== userId);
        this.repo.writeAll(carts);
        return true;
    }
}