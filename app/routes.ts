// app/routes.ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    // Pantalla principal del cajero (POS)
    index("routes/sales.tsx"),
    // Pantalla de selección de pago
    route("payment", "routes/payment.tsx"),
    // Pantalla de boleta (usa un ID para simular la boleta final)
    route("receipt/:saleId", "routes/receipt.tsx"),
] satisfies RouteConfig;