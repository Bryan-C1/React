import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "../pages/dashboard";
import Clientes from "../pages/clientes";
import Productos from "../pages/productos";
import Ventas from "../pages/ventas";
import Compras from "../pages/compras";      // ✅ importación que faltaba
import Proveedores from "../pages/proveedor";
import Login from "../pages/login";
import Registro from "../pages/registro";
import DetalleVenta from "../pages/detalleVenta";
import DetalleCompra from "../pages/detalleCompra";


const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/ventas" element={<Ventas />} />
        <Route path="/compras" element={<Compras />} />       {/* ✅ ruta que faltaba */}
        <Route path="/proveedores" element={<Proveedores />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ventas/:id" element={<DetalleVenta />} />
        <Route path="/compras/:id" element={<DetalleCompra />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;