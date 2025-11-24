import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '~/context/CartContext';
import { Button } from '../atoms/Button';
import { PriceDisplay } from '../atoms/PriceDisplay';

export const CartSummary: React.FC = () => {
    const { items, total, addItem, removeItem, clearCart } = useCart();
    const isCartEmpty = items.length === 0;

    return (
        <div className="flex flex-col h-full">
            <h2 className="text-4xl font-extrabold text-red-600 mb-6 border-b-4 border-yellow-500 pb-3">
                ORDEN
            </h2>

            {/* Lista de Items */}
            <div className="flex-grow space-y-4 overflow-y-auto pr-2 mb-6">
                {isCartEmpty ? (
                    <p className="text-gray-500 text-center py-10 text-xl font-medium">🛒 Carrito Vacío</p>
                ) : (
                    items.map(item => (
                        <div key={item.id} className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex-grow">
                                <p className="font-semibold text-lg truncate">{item.name}</p>
                                <p className="text-sm text-gray-500">@ <PriceDisplay price={item.price} className="text-sm" /></p>
                            </div>

                            {/* Controles de Cantidad */}
                            <div className="flex items-center space-x-2 mr-4">
                                <Button variant="secondary" onClick={() => removeItem(item.id)} className="p-1 w-8 h-8 text-lg">
                                    −
                                </Button>
                                <span className="font-bold text-xl w-6 text-center">{item.quantity}</span>
                                <Button variant="primary" onClick={() => addItem(item.id)} className="p-1 w-8 h-8 text-lg bg-red-600 hover:bg-red-700">
                                    +
                                </Button>
                            </div>

                            {/* Subtotal */}
                            <PriceDisplay price={item.subtotal} className="text-2xl text-red-700" />
                        </div>
                    ))
                )}
            </div>

            {/* Resumen y Total */}
            <div className="mt-auto pt-6 border-t-4 border-gray-500">
                <div className="flex justify-between items-center mb-5">
                    <span className="text-3xl font-extrabold">TOTAL:</span>
                    <PriceDisplay price={total} className="text-5xl text-red-800" />
                </div>

                {/* Botones de Acción */}
                <div className="space-y-3">
                    <Link to="/payment">
                        <Button disabled={isCartEmpty} className="w-full py-4 text-2xl bg-green-600 hover:bg-green-700">
                            PAGAR AHORA ➡️
                        </Button>
                    </Link>
                    <Button variant="danger" onClick={clearCart} disabled={isCartEmpty} className="w-full py-3 text-lg">
                        ❌ Cancelar Orden
                    </Button>
                </div>
            </div>
        </div>
    );
};