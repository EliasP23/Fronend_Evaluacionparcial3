import React from 'react';
import { Product } from '~/types/data';
import { Button } from '../atoms/Button';
import { PriceDisplay } from '../atoms/PriceDisplay';

interface ProductCardProps {
    product: Product;
    onAddToCart: (productId: string) => void; // Función dummy
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
    return (
        <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden h-full flex flex-col">
            {/* IMAGEN GRANDE PARA GUÍA VISUAL */}
            <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-40 object-cover border-b-2 border-red-500"
            />

            <div className="p-3 flex flex-col flex-grow">
                <h3 className="text-lg font-bold mb-1 text-gray-800">{product.name}</h3>
                <p className="text-xs text-gray-500 mb-2">{product.category}</p>

                <div className="mt-auto pt-2">
                    <PriceDisplay price={product.price} className="text-xl text-red-600 block mb-3" />
                    <Button onClick={() => onAddToCart(product.id)} variant="warning" className="w-full text-base">
                        Añadir
                    </Button>
                </div>
            </div>
        </div>
    );
};