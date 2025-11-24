import { MOCK_PRODUCTS } from '~/types/data';
import { CartSummary } from '~/components/organisms/CartSummary';
import { ProductCard } from '~/components/molecules/ProductCard';
import { useCart } from '~/context/CartContext';
import { MOCK_PRODUCTS } from '../types/data';
export function meta({}: Route.MetaArgs) {
    return [
        { title: "POS - Cajero McDonald's Style" },
        { name: "description", content: "Interfaz visual de punto de venta (POS) con Atomic Design." },
    ];
}

export default function SalesPage() {
    const { addItem } = useCart();

    // Agrupar productos por categoría para la visualización
    const categories = MOCK_PRODUCTS.reduce((acc, product) => {
        if (!acc[product.category]) {
            acc[product.category] = [];
        }
        acc[product.category].push(product);
        return acc;
    }, {} as Record<string, typeof MOCK_PRODUCTS>);

    return (
        <div className="flex h-screen bg-gray-100">

            {/* Columna Izquierda: Selección de Productos (8/12) */}
            <div className="w-8/12 p-6 overflow-y-auto">
                <header className="text-4xl font-extrabold text-gray-800 mb-6 border-b-4 border-gray-400 pb-3 sticky top-0 bg-gray-100 z-10">
                    🍔 MENÚ (GUÍA VISUAL)
                </header>

                {Object.entries(categories).map(([category, products]) => (
                    <section key={category} className="mb-8">
                        <h2 className="text-3xl font-bold border-l-8 border-red-500 pl-3 mb-4 text-gray-700">{category.toUpperCase()}</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {products.map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onAddToCart={addItem}
                                />
                            ))}
                        </div>
                    </section>
                ))}
            </div>

            {/* Columna Derecha: Resumen del Carrito (4/12) */}
            <div className="w-4/12 bg-gray-200 shadow-2xl p-6 border-l-4 border-red-500">
                <CartSummary />
            </div>
        </div>
    );
}