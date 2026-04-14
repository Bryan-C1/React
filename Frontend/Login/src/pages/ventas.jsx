import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Ventas = () => {
  const navigate = useNavigate();

  const [id_cliente, setIdCliente] = useState("");
  const [fecha, setFecha] = useState("");
  const [total, setTotal] = useState("");
  const [ventas, setVentas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  const cargarVentas = () => {
    fetch("http://localhost:3000/api/ventas")
      .then((res) => res.json())
      .then((data) => setVentas(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    cargarVentas();
    fetch("http://localhost:3000/api/clientes")
      .then((res) => res.json())
      .then((data) => setClientes(data))
      .catch((err) => console.error(err));
  }, []);

  const editarVenta = (v) => {
    setEditandoId(v.id_venta);
    setIdCliente(v.id_cliente);
    setFecha(v.fecha ? new Date(v.fecha).toISOString().split("T")[0] : "");
    setTotal(v.total);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setIdCliente("");
    setFecha("");
    setTotal("");
  };

  const guardarVenta = async () => {
    if (editandoId) {
      await fetch(`http://localhost:3000/api/ventas/${editandoId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id_cliente, fecha, total }),
      });
      alert("Venta actualizada correctamente");
      setEditandoId(null);
    } else {
      await fetch("http://localhost:3000/api/ventas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id_cliente, fecha, total }),
      });
      alert("Venta guardada correctamente");
    }
    setIdCliente("");
    setFecha("");
    setTotal("");
    cargarVentas();
  };

  const eliminarVenta = async (id) => {
    if (!confirm("¿Estás seguro de eliminar esta venta?")) return;
    await fetch(`http://localhost:3000/api/ventas/${id}`, { method: "DELETE" });
    cargarVentas();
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

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0D1117", fontFamily: "sans-serif" }}>

      <style>{`.btn-accion:hover { opacity: 0.85; }`}</style>

      {/* SIDEBAR */}
      <div style={{ width: 200, background: "#111827", borderRight: "1px solid rgba(255,255,255,0.06)", padding: "32px 0" }}>
        <div style={{ padding: "0 20px 24px", fontSize: 13, fontWeight: 600, color: "#34D399", letterSpacing: 1 }}>MENÚ</div>
        {menu.map((item) => {
          const activo = item.ruta === "/ventas";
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
            <h1 style={{ fontSize: 20, fontWeight: 600, color: "#fff", margin: 0 }}>Ventas</h1>
            <p style={{ fontSize: 12, color: "#6B7280", margin: "4px 0 0" }}>Registro de ventas</p>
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
            {editandoId ? `✏️ Editando Venta #${editandoId}` : "➕ Nueva Venta"}
          </h2>

          {/* CLIENTE DESPLEGABLE */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 11, color: "#6B7280", fontWeight: 500, display: "block", marginBottom: 6 }}>Cliente</label>
            <select
              value={id_cliente}
              onChange={(e) => setIdCliente(e.target.value)}
              style={{ ...inputStyle, maxWidth: 280, cursor: "pointer" }}
            >
              <option value="" style={{ background: "#0D1117" }}>Selecciona un cliente</option>
              {clientes.map((c) => (
                <option key={c.id_cliente} value={c.id_cliente} style={{ background: "#0D1117" }}>
                  {c.nombre} {c.apellido}
                </option>
              ))}
            </select>
          </div>

          {/* FECHA */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 11, color: "#6B7280", fontWeight: 500, display: "block", marginBottom: 6 }}>Fecha</label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              style={{ ...inputStyle, maxWidth: 280, colorScheme: "dark" }}
            />
          </div>

          {/* TOTAL */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 11, color: "#6B7280", fontWeight: 500, display: "block", marginBottom: 6 }}>Total</label>
            <input
              type="number"
              placeholder="0"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              style={{ ...inputStyle, maxWidth: 280 }}
            />
          </div>

          {/* BOTONES */}
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={guardarVenta}
              style={{ padding: "9px 24px", background: editandoId ? "#2563EB" : "#059669", border: "none", borderRadius: 8, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
            >
              {editandoId ? "Actualizar Venta" : "Guardar Venta"}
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
          <h2 style={{ fontSize: 14, fontWeight: 600, color: "#fff", margin: "0 0 16px" }}>📋 Historial de Ventas</h2>

          {ventas.length === 0 ? (
            <p style={{ color: "#6B7280", fontSize: 13 }}>No hay ventas registradas.</p>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["#", "Cliente", "Fecha", "Total", "Acciones"].map((col, i) => (
                    <th key={i} style={{ textAlign: "left", padding: "8px 12px", fontSize: 11, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ventas.map((v) => (
                  <tr key={v.id_venta} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <td style={{ padding: "10px 12px", fontSize: 13, color: "#6B7280" }}>{v.id_venta}</td>
                    <td style={{ padding: "10px 12px", fontSize: 13, color: "#fff" }}>{v.nombre_cliente}</td>
                    <td style={{ padding: "10px 12px", fontSize: 13, color: "#6B7280" }}>
                      {v.fecha ? new Date(v.fecha).toLocaleDateString("es-CO") : "—"}
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: 13, color: "#34D399", fontWeight: 600 }}>
                      ${Number(v.total).toLocaleString("es-CO", { minimumFractionDigits: 2 })}
                    </td>
                    <td style={{ padding: "10px 12px" }}>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          className="btn-accion"
                          onClick={() => navigate(`/ventas/${v.id_venta}`, { state: { desdeVentas: true } })}
                          style={{ padding: "5px 14px", background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.25)", borderRadius: 6, color: "#34D399", fontSize: 12, cursor: "pointer" }}
                        >
                          Detalles
                        </button>
                        <button
                          className="btn-accion"
                          onClick={() => editarVenta(v)}
                          style={{ padding: "5px 14px", background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.25)", borderRadius: 6, color: "#60A5FA", fontSize: 12, cursor: "pointer" }}
                        >
                          Editar
                        </button>
                        <button
                          className="btn-accion"
                          onClick={() => eliminarVenta(v.id_venta)}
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

export default Ventas;