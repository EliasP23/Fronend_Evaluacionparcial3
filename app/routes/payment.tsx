import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '~/context/CartContext';
import { Button } from '~/components/atoms/Button';
import { CartSummary } from '~/components/organisms/CartSummary';
import { PriceDisplay } from '~/components/atoms/PriceDisplay';

export default function PaymentPage() {
    const { total, items, processTransaction } = useCart();
    const navigate = useNavigate();

    // Estado Mock para la Interfaz de Pago Mixto
    const [paidAmount, setPaidAmount] = useState(0.00);
    const [paymentsList, setPaymentsList] = useState<{ method: string; amount: number }[]>([]);
    const [cashInput, setCashInput] = useState<number>(0);

    const remaining = total - paidAmount;
    const isComplete = remaining <= 0 && items.length > 0;

    // Funciones Dummy para simular acciones
    const handlePaymentClick = (method: string, amount: number) => {
        const finalAmount = Math.min(amount, remaining > 0 ? remaining : 0);
        if (finalAmount <= 0) return;

        // Actualización Mock
        const newPaidAmount = paidAmount + finalAmount;
        setPaidAmount(newPaidAmount);
        setPaymentsList(prev => [...prev, { method, amount: finalAmount }]);
        setCashInput(0);

        // Si el pago está completo, simular la transacción
        if (newPaidAmount >= total && items.length > 0) {
            handleProcessSale();
        }
    };

    const handleProcessSale = async () => {
        const mockSale = await processTransaction(paymentsList.map(p => ({ method: p.method as any, amount: p.amount })));
        navigate(`/receipt/${mockSale.id}`, { state: { saleDetails: mockSale } });
    };

    if (items.length === 0) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="text-center p-10 bg-white rounded-xl shadow-lg">
                    <p className="text-2xl font-bold mb-4">No hay productos para pagar.</p>
                    <Link to="/">
                        <Button>Volver al POS</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-gray-100">

            {/* Columna Izquierda: Métodos de Pago (8/12) */}
            <div className="w-8/12 p-8 overflow-y-auto">
                <header className="text-4xl font-extrabold text-blue-600 mb-6 border-b-4 border-blue-400 pb-3">
                    💳 SELECCIÓN DE PAGO
                </header>

                <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h2 className="text-3xl font-extrabold mb-4 flex justify-between">
                        TOTAL: <PriceDisplay price={total} className="text-red-700 text-4xl" />
                    </h2>
                    <h3 className="text-xl font-semibold mb-4 flex justify-between">
                        PENDIENTE: <PriceDisplay price={Math.max(0, remaining)} className={`text-3xl ${remaining > 0 ? 'text-red-600' : 'text-green-600'}`} />
                    </h3>
                </div>

                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-700">PAGOS RÁPIDOS</h2>
                    <div className="grid grid-cols-3 gap-6">
                        <Button onClick={() => handlePaymentClick('CREDIT', remaining)} disabled={isComplete} className="p-6 bg-purple-600 hover:bg-purple-700 text-white text-xl">
                            CRÉDITO
                        </Button>
                        <Button onClick={() => handlePaymentClick('DEBIT', remaining)} disabled={isComplete} className="p-6 bg-teal-600 hover:bg-teal-700 text-white text-xl">
                            DÉBITO
                        </Button>
                        <Button onClick={() => handlePaymentClick('CASH', remaining)} disabled={isComplete} className="p-6 bg-orange-600 hover:bg-orange-700 text-white text-xl">
                            EFECTIVO (Total)
                        </Button>
                    </div>

                    {/* INTERFAZ DE PAGO MIXTO/PARCIAL */}
                    <div className="border-4 border-yellow-500 p-6 rounded-xl bg-yellow-50 shadow-inner space-y-4">
                        <h3 className="text-2xl font-extrabold text-gray-800">MEZCLAR MEDIOS DE PAGO</h3>
                        <label className="block text-lg font-medium text-gray-700">Monto Parcial en Efectivo</label>
                        <input
                            type="number"
                            value={cashInput || ''}
                            onChange={(e) => setCashInput(parseFloat(e.target.value) || 0)}
                            className="p-3 border-2 border-gray-400 rounded-lg w-full text-2xl"
                            min="0"
                            max={Math.max(0, remaining)}
                            placeholder={`Monto a Pagar (Máx: ${Math.max(0, remaining).toFixed(2)})`}
                            disabled={isComplete}
                        />
                        <Button
                            onClick={() => handlePaymentClick('CASH', cashInput)}
                            disabled={isComplete || cashInput <= 0 || cashInput > remaining}
                            className="w-full p-3 text-lg"
                        >
                            Añadir Pago en Efectivo: <PriceDisplay price={cashInput} className="text-white text-lg ml-2" />
                        </Button>

                        <div className="text-center pt-3 border-t border-gray-300">
                            <Button variant="secondary" onClick={() => handlePaymentClick('OTHER', remaining)} disabled={isComplete} className="text-base">
                                Añadir Otro Medio de Pago (Restante)
                            </Button>
                        </div>
                    </div>
                </div>

                <h3 className="text-2xl font-semibold mt-8 text-gray-700">📝 Pagos Registrados:</h3>
                <ul className="list-disc list-inside bg-white p-4 rounded-lg shadow-sm space-y-1">
                    {paymentsList.map((p, i) => (
                        <li key={i} className="flex justify-between py-1 border-b last:border-b-0">
                            <span className="font-medium text-gray-700">{p.method}</span>
                            <PriceDisplay price={p.amount} className="font-bold text-green-700 text-lg" />
                        </li>
                    ))}
                    {paymentsList.length === 0 && <li className="text-gray-500">Ningún pago registrado aún.</li>}
                </ul>

                {isComplete && (
                    <div className="mt-8 text-center p-6 bg-green-100 rounded-xl shadow-md border-2 border-green-500">
                        <p className="text-2xl font-bold text-green-700 mb-4">PAGO COMPLETO! VUELTO: <PriceDisplay price={paidAmount - total} className="text-3xl text-green-800" /></p>
                        <Button onClick={handleProcessSale} className="w-2/3 py-4 text-2xl bg-indigo-600 hover:bg-indigo-700">
                            ✅ CERRAR VENTA
                        </Button>
                    </div>
                )}
            </div>

            {/* Columna Derecha: Resumen del Carrito (4/12) - Estático para referencia */}
            <div className="w-4/12 bg-gray-200 p-6 border-l-4 border-red-500">
                <CartSummary />
            </div>
        </div>
    );
}