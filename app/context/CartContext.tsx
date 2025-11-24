import React, { createContext, useContext, useMemo, useState } from 'react';
import { CartItem, MOCK_PRODUCTS, Payment, Sale, MOCK_CART_ITEMS } from '../types/data';
interface CartContextValue {
    items: CartItem[];
    total: number;
    addItem: (productId: string) => void;
    removeItem: (productId: string) => void;
    clearCart: () => void;
    processTransaction: (payments: Payment[]) => Promise<Sale>;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Usamos useState para la simulación visual, pero las funciones de actualización son dummies
    const [items, setItems] = useState<CartItem[]>(MOCK_CART_ITEMS);
    const total = useMemo(() => items.reduce((sum, item) => sum + item.subtotal, 0), [items]);

    const value = useMemo(() => ({
        items,
        total,
        // Funciones DUMMY (solo logean la acción, no cambian el estado real)
        addItem: (productId: string) => console.log(`DUMMY: Añadir producto ${productId}`),
        removeItem: (productId: string) => console.log(`DUMMY: Eliminar producto ${productId}`),
        clearCart: () => console.log('DUMMY: Limpiar carrito'),
        processTransaction: (payments: Payment[]): Promise<Sale> => {
            return new Promise(resolve => {
                // Retorna un mock de venta exitosa
                const mockSale: Sale = {
                    id: "MOCK-SALE-123",
                    date: new Date().toISOString(),
                    items: MOCK_CART_ITEMS,
                    payments: payments,
                    totalAmount: total,
                    changeGiven: 0.00,
                    status: 'COMPLETED',
                };
                resolve(mockSale);
            });
        }
    }), [items, total]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};