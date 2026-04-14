import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Proveedores = () => {
  // 📦 Lista de proveedores del servidor
  const [proveedores, setProveedores] = useState([]);

  // 📝 Valores del formulario
  const [form, setForm] = useState({ nombre: "", apellido: "", correo: "", direccion: "", telefono: "" });

  // ✏️ Proveedor siendo editado (null = modo creación)
  const [editando, setEditando] = useState(null);

  // 🧭 Navegación entre páginas
  const navigate = useNavigate();

  // 👤 Usuario logueado desde localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const iniciales = user.Nombre
    ? user.Nombre.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  // 🚪 Cerrar sesión
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // 🔄 Trae todos los proveedores del servidor
  const cargarProveedores = () => {
    fetch("http://localhost:3000/api/proveedores")
      .then(res => res.json())
      .then(data => setProveedores(data))
      .catch(err => console.error(err));
  };

  // ⚡ Carga proveedores al abrir la página
  useEffect(() => { cargarProveedores(); }, []);

  // ➕ Crea un proveedor nuevo
  const crearProveedor = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:3000/api/proveedores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ nombre: "", apellido: "", correo: "", direccion: "", telefono: "" });
    cargarProveedores();
  };

  // ✏️ Carga datos del proveedor en el formulario para editar
  const editar = (p) => {
    setEditando(p);
    setForm({ nombre: p.nombre, apellido: p.apellido, correo: p.correo, direccion: p.direccion, telefono: p.telefono });
  };

  // 💾 Guarda los cambios del proveedor editado
  const actualizar = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:3000/api/proveedores/${editando.id_proveedor}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setEditando(null);
    setForm({ nombre: "", apellido: "", correo: "", direccion: "", telefono: "" });
    cargarProveedores();
  };

  // 🗑 Elimina el proveedor con ese ID
  const eliminar = async (id) => {
    await fetch(`http://localhost:3000/api/proveedores/${id}`, { method: "DELETE" });
    cargarProveedores();
  };

  // 📋 Menú lateral
  const menu = [
    { nombre: "Dashboard",   ruta: "/dashboard"   },
    { nombre: "Clientes",    ruta: "/clientes"    },
    { nombre: "Productos",   ruta: "/productos"   },
    { nombre: "Ventas",      ruta: "/ventas"      },
    { nombre: "Compras",     ruta: "/compras"     },
    { nombre: "Proveedores", ruta: "/proveedores" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0D1117", fontFamily: "sans-serif" }}>

      {/* 🔹 SIDEBAR — navegación izquierda */}
      <div style={{ width: 200, background: "#111827", borderRight: "1px solid rgba(255,255,255,0.06)", padding: "32px 0" }}>
        <div style={{ padding: "0 20px 24px", fontSize: 13, fontWeight: 600, color: "#34D399", letterSpacing: 1 }}>MENÚ</div>
        {menu.map((item, i) => (
          <div key={item.nombre} onClick={() => navigate(item.ruta)}
            style={{
              padding: "10px 20px", fontSize: 13,
              // Índice 5 = Proveedores, ese se resalta en verde
              color: i === 5 ? "#fff" : "rgba(255,255,255,0.4)",
              background: i === 5 ? "rgba(52,211,153,0.08)" : "transparent",
              borderRight: i === 5 ? "2px solid #34D399" : "none",
              cursor: "pointer"
            }}>
            {item.nombre}
          </div>
        ))}
      </div>

      {/* 🔹 CONTENIDO PRINCIPAL */}
      <div style={{ flex: 1, padding: 32 }}>

        {/* 🔹 HEADER — título y usuario */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 600, color: "#fff", margin: 0 }}>Proveedores</h1>
            <p style={{ fontSize: 12, color: "#6B7280", margin: "4px 0 0" }}>Gestión de proveedores</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#a78bfa,#60a5fa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#fff" }}>
              {iniciales}
            </div>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>{user.Nombre || "Usuario"}</span>
            <button onClick={handleLogout} style={{ marginLeft: 12, padding: "6px 14px", background: "transparent", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 6, color: "rgba(255,255,255,0.5)", fontSize: 12, cursor: "pointer" }}>
              Salir
            </button>
          </div>
        </div>

        {/* 🔹 FORMULARIO — crear o editar proveedor */}
        <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: 24, marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h2 style={{ fontSize: 14, fontWeight: 600, color: "#fff", margin: 0 }}>
              {editando ? "✏️ Editar Proveedor" : "➕ Nuevo Proveedor"}
            </h2>
            {/* Botón cancelar solo aparece al editar */}
            {editando && (
              <button onClick={() => { setEditando(null); setForm({ nombre: "", apellido: "", correo: "", direccion: "", telefono: "" }); }}
                style={{ padding: "6px 14px", background: "transparent", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 6, color: "rgba(255,255,255,0.5)", fontSize: 12, cursor: "pointer" }}>
                Cancelar
              </button>
            )}
          </div>

          <form onSubmit={editando ? actualizar : crearProveedor} style={{ display: "flex", flexDirection: "column", gap: 12 }}>

            {/* Fila 1 — Nombre, Apellido, Teléfono */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { placeholder: "Nombre",   key: "nombre",   type: "text" },
                { placeholder: "Apellido", key: "apellido", type: "text" },
                { placeholder: "Teléfono", key: "telefono", type: "text" },
              ].map(({ placeholder, key, type }) => (
                <div key={key} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ fontSize: 11, color: "#6B7280", fontWeight: 500 }}>{placeholder}</label>
                  <input type={type} placeholder={placeholder} value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })} required
                    style={{ padding: "9px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", background: "#0D1117", color: "#fff", fontSize: 13, outline: "none" }} />
                </div>
              ))}
            </div>

            {/* Fila 2 — Correo, Dirección y botón */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 12, alignItems: "end" }}>
              {[
                { placeholder: "Correo",    key: "correo",    type: "email" },
                { placeholder: "Dirección", key: "direccion", type: "text"  },
              ].map(({ placeholder, key, type }) => (
                <div key={key} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ fontSize: 11, color: "#6B7280", fontWeight: 500 }}>{placeholder}</label>
                  <input type={type} placeholder={placeholder} value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })} required
                    style={{ padding: "9px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", background: "#0D1117", color: "#fff", fontSize: 13, outline: "none" }} />
                </div>
              ))}
              <button type="submit" style={{ padding: "9px 20px", background: editando ? "#7C3AED" : "#059669", border: "none", borderRadius: 8, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>
                {editando ? "Actualizar" : "Crear Proveedor"}
              </button>
            </div>

          </form>
        </div>

        {/* 🔹 TABLA — lista de proveedores */}
        <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                {["ID", "Nombre", "Apellido", "Correo", "Dirección", "Teléfono", "Acciones"].map(col => (
                  <th key={col} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1 }}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {proveedores.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ padding: 32, textAlign: "center", color: "#6B7280", fontSize: 13 }}>
                    No hay proveedores registrados
                  </td>
                </tr>
              ) : (
                proveedores.map((p, i) => (
                  <tr key={p.id_proveedor} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6B7280" }}>#{p.id_proveedor}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#fff", fontWeight: 500 }}>{p.nombre}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{p.apellido}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{p.correo}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{p.direccion}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{p.telefono}</td>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={() => editar(p)} style={{ padding: "5px 12px", background: "rgba(96,165,250,0.1)", border: "1px solid rgba(96,165,250,0.3)", borderRadius: 6, color: "#60A5FA", fontSize: 12, cursor: "pointer" }}>
                          Editar
                        </button>
                        <button onClick={() => eliminar(p.id_proveedor)} style={{ padding: "5px 12px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 6, color: "#F87171", fontSize: 12, cursor: "pointer" }}>
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default Proveedores;