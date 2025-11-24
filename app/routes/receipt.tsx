import React from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { Sale } from '~/types/data';
import { Button } from '~/components/atoms/Button';
import { PriceDisplay } from '~/components/atoms/PriceDisplay';

export default function ReceiptPage() {
    const { saleId } = useParams<{ saleId: string }>();
    const location = useLocation();

    // Usar los datos de la venta que fueron pasados durante la navegación (MOCK)
    const saleData: Sale = location.state?.saleDetails;

    if (!saleData) {
        return (
            <div className="flex justify-center items-center h-screen bg-gray-100">
                <div className="text-center p-10 bg-white rounded-xl shadow-lg">
                    <p className="text-2xl font-bold text-red-600 mb-4">❌ Error: No se encontraron datos de la boleta.</p>
                    <p className="mb-6">ID de Venta Solicitado: {saleId}</p>
                    <Link to="/">
                        <Button>Volver al POS</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 bg-gray-100 min-h-screen flex flex-col items-center">
            <main className="w-full max-w-xl p-8 bg-white shadow-2xl rounded-lg font-mono border-t-8 border-red-600">
                <h1 className="text-4xl font-extrabold text-center text-red-800 mb-6 border-b pb-3">MCDONALD'S BOLETA</h1>


                <div className="text-sm border-b pb-4 mb-4 space-y-1">
                    <p className="flex justify-between"><span>ID Venta:</span> <span>{saleData.id}</span></p>
                    <p className="flex justify-between"><span>Fecha/Hora:</span> <span>{new Date(saleData.date).toLocaleString()}</span></p>
                </div>

                <section className="space-y-3 border-b pb-4 mb-4">
                    <h2 className="font-bold text-lg text-gray-700">DETALLE DEL PEDIDO</h2>
                    {saleData.items.map(item => (
                        <div key={item.id} className="flex justify-between text-base">
                            <span className='w-2/3 truncate'>{item.name} (x{item.quantity})</span>
                            <PriceDisplay price={item.subtotal} className="font-semibold" />
                        </div>
                    ))}
                </section>

                <div className="flex justify-between font-bold text-3xl mb-6 pt-4 border-t-2 border-dashed">
                    <span>TOTAL:</span>
                    <PriceDisplay price={saleData.totalAmount} className="text-4xl text-red-700" />
                </div>

                <section className="mt-4">
                    <h2 className="font-bold text-lg text-gray-700 mb-2">PAGOS RECIBIDOS</h2>
                    {saleData.payments.map((p, index) => (
                        <div key={index} className="flex justify-between text-base py-1">
                            <span>{p.method}</span>
                            <PriceDisplay price={p.amount} className="font-bold text-green-700" />
                        </div>
                    ))}
                </section>

                {saleData.changeGiven > 0 && (
                    <div className="flex justify-between font-bold text-xl mt-4 p-3 bg-green-100 rounded border-2 border-green-500">
                        <span>VUELTO ENTREGADO:</span>
                        <PriceDisplay price={saleData.changeGiven} className="text-2xl text-green-800" />
                    </div>
                )}

                <p className="text-center mt-8 text-2xl font-bold text-gray-800">¡GRACIAS POR SU COMPRA!</p>
            </main>

            <Link to="/">
                <Button className="mt-8 p-4 text-xl">
                    INICIAR NUEVA VENTA
                </Button>
            </Link>
        </div>
    );
}