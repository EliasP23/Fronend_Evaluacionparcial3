export type PaymentMethod = 'CASH' | 'CREDIT' | 'DEBIT' | 'MIXED';

export interface Product {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    category: string;
}

export interface CartItem extends Product {
    quantity: number;
    subtotal: number;
}

export interface Payment {
    method: PaymentMethod;
    amount: number;
}

export interface Sale {
    id: string;
    date: string;
    items: CartItem[];
    payments: Payment[];
    totalAmount: number;
    changeGiven: number;
    status: 'COMPLETED';
}

// 🍔🍟 DATOS DE PRODUCTOS SIMULADOS PARA LA INTERFAZ
export const MOCK_PRODUCTS: Product[] = [
    { id: "p1", name: "Big Mac", price: 5.99, imageUrl: "https://via.placeholder.com/200/FF0000/FFFFFF?text=Big+Mac", category: "Hamburguesas" },
    { id: "p2", name: "Papas Fritas", price: 2.50, imageUrl: "https://via.placeholder.com/200/FF8800/FFFFFF?text=Papas", category: "Acompañamientos" },
    { id: "p3", name: "Coca-Cola", price: 1.99, imageUrl: "https://via.placeholder.com/200/0000FF/FFFFFF?text=Coca-Cola", category: "Bebidas" },
    { id: "p4", name: "McFlurry Oreo", price: 3.50, imageUrl: "https://via.placeholder.com/200/AAAAAA/FFFFFF?text=McFlurry", category: "Postres" },
    { id: "p5", name: "Nuggets 10pc", price: 8.99, imageUrl: "https://via.placeholder.com/200/FFFF00/000000?text=Nuggets", category: "Hamburguesas" },
    { id: "p6", name: "McCombo Grande", price: 10.99, imageUrl: "https://via.placeholder.com/200/008000/FFFFFF?text=Combo", category: "Combos" },
    { id: "p7", name: "Apple Pie", price: 2.00, imageUrl: "https://via.placeholder.com/200/D2B48C/FFFFFF?text=Pie", category: "Postres" },
];

// 🛒 ITEMS INICIALES MOCK PARA EL CARRITO
export const MOCK_CART_ITEMS: CartItem[] = [
    { ...MOCK_PRODUCTS[0], quantity: 1, subtotal: MOCK_PRODUCTS[0].price },
    { ...MOCK_PRODUCTS[2], quantity: 2, subtotal: MOCK_PRODUCTS[2].price * 2 },
];