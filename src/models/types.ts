
export interface BaseEntity {
    createdAt: string;
    updatedAt: string;
}

export interface Menu extends BaseEntity {
    foodId: string;
    name: string;
    description: string;
    category: string;
    price: number;
    available: boolean;
    preparationTime: number; // in mins
}

export interface CartItem {
    foodId: string;
    quantity: number;
    price: number;
}

export interface Cart extends BaseEntity {
    cartId: string;
    userId: string;
    items: CartItem[];
    subtotal: number;
    tax: number;
    totalAmount: number;
}

export interface Order extends BaseEntity {
    orderId: string;
    userId: string;
    items: CartItem[];
    totalAmount: number;
    paymentStatus: 'PENDING' | 'SUCCESS' | 'FAILED';
    orderStatus: 'PLACED' | 'ACCEPTED' | 'PREPARING' | 'READY' | 'DELIVERED' | 'CANCELLED';
}

export interface Payment extends BaseEntity {
    paymentId: string;
    orderId: string;
    userId: string;
    amount: number;
    paymentMethod: string;
    transactionId: string;
    paymentStatus: 'PENDING' | 'SUCCESS' | 'FAILED';
}
