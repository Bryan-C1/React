import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Compras = () => {
  const navigate = useNavigate();

  const [proveedor_id, setProveedorId] = useState("");
  const [fecha, setFecha] = useState("");
  const [detalles, setDetalles] = useState([{ producto_id: "", cantidad: 1, precio: 0 }]);
  const [compras, setCompras] = useState([]);
  const [proveedores, setProveedores] = useState([]);
  const [productos, setProductos] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  const cargarCompras = () => {
    fetch("http://localhost:3000/api/compras")
      .then((res) => res.json())
      .then((data) => setCompras(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    cargarCompras();
    fetch("http://localhost:3000/api/proveedores")
      .then((res) => res.json())
      .then((data) => setProveedores(data))
      .catch((err) => console.error(err));
    fetch("http://localhost:3000/api/productos")
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((err) => console.error(err));
  }, []);

  const total = detalles.reduce(
    (acc, item) => acc + Number(item.cantidad) * Number(item.precio), 0
  );

  const agregarFila = () => {
    setDetalles([...detalles, { producto_id: "", cantidad: 1, precio: 0 }]);
  };

  const eliminarFila = (index) => {
    if (detalles.length === 1) return;
    setDetalles(detalles.filter((_, i) => i !== index));
  };

  const handleDetalleChange = (index, campo, valor) => {
    const nuevos = [...detalles];
    nuevos[index][campo] = valor;
    setDetalles(nuevos);
  };

  const handleProductoChange = (index, producto_id) => {
    const producto = productos.find(p => p.id_producto == producto_id);
    const nuevos = [...detalles];
    nuevos[index].producto_id = producto_id;
    nuevos[index].precio = producto ? Number(producto.precio) : 0;
    setDetalles(nuevos);
  };

  const editarCompra = async (c) => {
    setEditandoId(c.id_compra);
    setProveedorId(c.id_proveedor);
    setFecha(c.fecha ? new Date(c.fecha).toISOString().split("T")[0] : "");

    const res = await fetch(`http://localhost:3000/api/detalle_compras/${c.id_compra}`);
    const data = await res.json();

    if (data.length > 0) {
      setDetalles(data.map((item) => ({
        producto_id: item.id_producto,
        cantidad: item.cantidad,
        precio: item.precio || 0,
      })));
    } else {
      setDetalles([{ producto_id: "", cantidad: 1, precio: 0 }]);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setProveedorId("");
    setFecha("");
    setDetalles([{ producto_id: "", cantidad: 1, precio: 0 }]);
  };

  const crearCompra = async () => {
    if (editandoId) {
      await fetch(`http://localhost:3000/api/compras/${editandoId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proveedor_id, fecha, detalles }),
      });
      alert("Compra actualizada correctamente");
      setEditandoId(null);
    } else {
      await fetch("http://localhost:3000/api/compras", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proveedor_id, fecha, detalles }),
      });
      alert("Compra guardada correctamente");
    }
    setProveedorId("");
    setFecha("");
    setDetalles([{ producto_id: "", cantidad: 1, precio: 0 }]);
    cargarCompras();
  };

  const eliminarCompra = async (id) => {
    if (!confirm("¿Estás seguro de eliminar esta compra?")) return;
    await fetch(`http://localhost:3000/api/compras/${id}`, { method: "DELETE" });
    cargarCompras();
  };

  const menu = [
    { nombre: "Dashboard",   ruta: "/dashboard"  },
    { nombre: "Clientes",    ruta: "/clientes"    },
    { nombre: "Productos",   ruta: "/productos"   },
    { nombre: "Ventas",      ruta: "/ventas"      },
    { nombre: "Compras",     ruta: "/compras"     },
    { nombre: "Proveedores", ruta: "/proveedores" },
  ];

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const inputStyle = {
    padding: "9px 12px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.1)",
    background: "#0D1117",
    color: "#fff",
    fontSize: 13,
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  };

  const arrowBtn = (extra = {}) => ({
    padding: "2px 8px",
    background: "transparent",
    border: "none",
    color: "#6B7280",
    cursor: "pointer",
    fontSize: 10,
    lineHeight: 1.2,
    ...extra,
  });

  const NumericInput = ({ value, onChange, min = 0, step = 1 }) => (
    <div style={{ display: "flex", alignItems: "center", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, overflow: "hidden" }}>
      <input
        type="number"
        min={min}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ ...inputStyle, border: "none", borderRadius: 0, width: "100%" }}
      />
      <div style={{ display: "flex", flexDirection: "column", borderLeft: "1px solid rgba(255,255,255,0.1)" }}>
        <button onClick={() => onChange(Number(value) + step)} style={arrowBtn()}>▲</button>
        <button onClick={() => onChange(Math.max(min, Number(value) - step))} style={arrowBtn({ borderTop: "1px solid rgba(255,255,255,0.1)" })}>▼</button>
      </div>
    </div>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0D1117", fontFamily: "sans-serif" }}>

      <style>{`
        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
        input[type="number"] { -moz-appearance: textfield; }
        .btn-detalle:hover { background: rgba(52,211,153,0.15) !important; }
      `}</style>

      {/* SIDEBAR */}
      <div style={{ width: 200, background: "#111827", borderRight: "1px solid rgba(255,255,255,0.06)", padding: "32px 0" }}>
        <div style={{ padding: "0 20px 24px", fontSize: 13, fontWeight: 600, color: "#34D399", letterSpacing: 1 }}>MENÚ</div>
        {menu.map((item) => {
          const activo = item.ruta === "/compras";
          return (
            <div
              key={item.nombre}
              onClick={() => navigate(item.ruta)}
              style={{
                padding: "10px 20px",
                fontSize: 13,
                color: activo ? "#fff" : "rgba(255,255,255,0.4)",
                background: activo ? "rgba(52,211,153,0.08)" : "transparent",
                borderRight: activo ? "2px solid #34D399" : "none",
                cursor: "pointer",
              }}
            >
              {item.nombre}
            </div>
          );
        })}
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: 32 }}>

        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 600, color: "#fff", margin: 0 }}>Compras</h1>
            <p style={{ fontSize: 12, color: "#6B7280", margin: "4px 0 0" }}>Registro de órdenes de compra</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#a78bfa,#60a5fa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#fff" }}>
              {user.Nombre ? user.Nombre.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "?"}
            </div>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>{user.Nombre || "Usuario"}</span>
            <button onClick={handleLogout} style={{ marginLeft: 12, padding: "6px 14px", background: "transparent", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 6, color: "rgba(255,255,255,0.5)", fontSize: 12, cursor: "pointer" }}>
              Salir
            </button>
          </div>
        </div>

        {/* CARD FORMULARIO */}
        <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: 24, marginBottom: 24 }}>

          <h2 style={{ fontSize: 14, fontWeight: 600, color: "#fff", margin: "0 0 16px" }}>
            {editandoId ? `✏️ Editando Compra #${editandoId}` : "➕ Nueva Compra"}
          </h2>

          {/* PROVEEDOR */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 11, color: "#6B7280", fontWeight: 500, display: "block", marginBottom: 6 }}>Proveedor</label>
            <select
              value={proveedor_id}
              onChange={(e) => setProveedorId(e.target.value)}
              style={{ ...inputStyle, maxWidth: 280, cursor: "pointer" }}
            >
              <option value="" style={{ background: "#0D1117" }}>Selecciona un proveedor</option>
              {proveedores.map((p) => (
                <option key={p.id_proveedor} value={p.id_proveedor} style={{ background: "#0D1117" }}>
                  {p.nombre} {p.apellido}
                </option>
              ))}
            </select>
          </div>

          {/* FECHA */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 11, color: "#6B7280", fontWeight: 500, display: "block", marginBottom: 6 }}>Fecha</label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              style={{ ...inputStyle, maxWidth: 280, colorScheme: "dark" }}
            />
          </div>

          {/* ENCABEZADOS */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 100px 40px", gap: 10, marginBottom: 8 }}>
            {["Producto", "Cantidad", "Subtotal", ""].map((col, i) => (
              <span key={i} style={{ fontSize: 11, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1 }}>{col}</span>
            ))}
          </div>

          {/* FILAS DINÁMICAS */}
          {detalles.map((item, i) => {
            const subtotal = Number(item.cantidad) * Number(item.precio);
            return (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 100px 40px", gap: 10, marginBottom: 10, alignItems: "center" }}>
                <select
                  value={item.producto_id}
                  onChange={(e) => handleProductoChange(i, e.target.value)}
                  style={{ ...inputStyle, cursor: "pointer" }}
                >
                  <option value="" style={{ background: "#0D1117" }}>Selecciona un producto</option>
                  {productos.map((p) => (
                    <option key={p.id_producto} value={p.id_producto} style={{ background: "#0D1117" }}>
                      {p.nombre} — ${Number(p.precio).toLocaleString("es-CO")}
                    </option>
                  ))}
                </select>
                <NumericInput
                  value={item.cantidad}
                  min={1}
                  step={1}
                  onChange={(val) => handleDetalleChange(i, "cantidad", val)}
                />
                <span style={{ fontSize: 13, color: "#34D399", fontWeight: 500, paddingLeft: 4 }}>
                  ${subtotal.toLocaleString("es-CO", { minimumFractionDigits: 2 })}
                </span>
                <button
                  onClick={() => eliminarFila(i)}
                  style={{ padding: "5px 10px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 6, color: "#F87171", fontSize: 12, cursor: "pointer" }}
                >✕</button>
              </div>
            );
          })}

          {/* PIE */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            <button
              onClick={agregarFila}
              style={{ padding: "7px 16px", background: "transparent", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, color: "rgba(255,255,255,0.5)", fontSize: 13, cursor: "pointer" }}
            >
              + Agregar producto
            </button>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontSize: 11, color: "#6B7280", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Total</span>
              <span style={{ fontSize: 22, fontWeight: 700, color: "#34D399" }}>
                ${total.toLocaleString("es-CO", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* BOTONES */}
          <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
            <button
              onClick={crearCompra}
              style={{ padding: "9px 24px", background: editandoId ? "#2563EB" : "#059669", border: "none", borderRadius: 8, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
            >
              {editandoId ? "Actualizar Compra" : "Guardar Compra"}
            </button>
            {editandoId && (
              <button
                onClick={cancelarEdicion}
                style={{ padding: "9px 24px", background: "transparent", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, color: "rgba(255,255,255,0.5)", fontSize: 13, cursor: "pointer" }}
              >
                Cancelar
              </button>
            )}
          </div>
        </div>

        {/* CARD TABLA */}
        <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: 24 }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: "#fff", margin: "0 0 16px" }}>📋 Historial de Compras</h2>

          {compras.length === 0 ? (
            <p style={{ color: "#6B7280", fontSize: 13 }}>No hay compras registradas.</p>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["#", "Proveedor", "Fecha", "Subtotal", "Acciones"].map((col, i) => (
                    <th key={i} style={{ textAlign: "left", padding: "8px 12px", fontSize: 11, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compras.map((c) => (
                  <tr key={c.id_compra} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <td style={{ padding: "10px 12px", fontSize: 13, color: "#6B7280" }}>{c.id_compra}</td>
                    <td style={{ padding: "10px 12px", fontSize: 13, color: "#fff" }}>{c.proveedor}</td>
                    <td style={{ padding: "10px 12px", fontSize: 13, color: "#6B7280" }}>
                      {c.fecha ? new Date(c.fecha).toLocaleDateString("es-CO") : "—"}
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: 13, color: "#34D399", fontWeight: 600 }}>
                      ${Number(c.total).toLocaleString("es-CO", { minimumFractionDigits: 2 })}
                    </td>
                    <td style={{ padding: "10px 12px" }}>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          className="btn-detalle"
                          onClick={() => navigate(`/compras/${c.id_compra}`)}
                          style={{ padding: "5px 14px", background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.25)", borderRadius: 6, color: "#34D399", fontSize: 12, cursor: "pointer" }}
                        >
                          Detalles
                        </button>
                        <button
                          onClick={() => editarCompra(c)}
                          style={{ padding: "5px 14px", background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.25)", borderRadius: 6, color: "#60A5FA", fontSize: 12, cursor: "pointer" }}
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => eliminarCompra(c.id_compra)}
                          style={{ padding: "5px 14px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 6, color: "#F87171", fontSize: 12, cursor: "pointer" }}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Compras;