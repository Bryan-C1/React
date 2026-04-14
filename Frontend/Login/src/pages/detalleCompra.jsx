import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const DetalleCompra = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [detalle, setDetalle] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:3000/api/detalle_compras/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setDetalle(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const totalGeneral = detalle.reduce(
    (acc, item) => acc + Number(item.cantidad) * Number(item.precio),
    0
  );

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (loading) return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0D1117", alignItems: "center", justifyContent: "center" }}>
      <p style={{ color: "#6B7280", fontSize: 14 }}>Cargando detalle...</p>
    </div>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0D1117", fontFamily: "sans-serif" }}>

      {/* SIDEBAR */}
      <div style={{ width: 200, background: "#111827", borderRight: "1px solid rgba(255,255,255,0.06)", padding: "32px 0" }}>
        <div style={{ padding: "0 20px 24px", fontSize: 13, fontWeight: 600, color: "#34D399", letterSpacing: 1 }}>MENÚ</div>
        {[
          { nombre: "Dashboard",   ruta: "/dashboard"  },
          { nombre: "Clientes",    ruta: "/clientes"    },
          { nombre: "Productos",   ruta: "/productos"   },
          { nombre: "Ventas",      ruta: "/ventas"      },
          { nombre: "Compras",     ruta: "/compras"     },
          { nombre: "Proveedores", ruta: "/proveedores" },
        ].map((item) => (
          <div
            key={item.nombre}
            onClick={() => navigate(item.ruta)}
            style={{
              padding: "10px 20px",
              fontSize: 13,
              color: item.ruta === "/compras" ? "#fff" : "rgba(255,255,255,0.4)",
              background: item.ruta === "/compras" ? "rgba(52,211,153,0.08)" : "transparent",
              borderRight: item.ruta === "/compras" ? "2px solid #34D399" : "none",
              cursor: "pointer",
            }}
          >
            {item.nombre}
          </div>
        ))}
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: 32 }}>

        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 600, color: "#fff", margin: 0 }}>Detalle de Compra #{id}</h1>
            <p style={{ fontSize: 12, color: "#6B7280", margin: "4px 0 0" }}>Productos incluidos en esta orden</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#a78bfa,#60a5fa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#fff" }}>
              {user.Nombre ? user.Nombre.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "?"}
            </div>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>{user.Nombre || "Usuario"}</span>
          </div>
        </div>

        {/* CARD DETALLE */}
        <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: 24 }}>

          {detalle.length === 0 ? (
            <p style={{ color: "#6B7280", fontSize: 13 }}>No hay productos registrados para esta compra.</p>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Producto", "Precio compra", "Cantidad", "Total"].map((col, i) => (
                    <th key={i} style={{ textAlign: "left", padding: "8px 12px", fontSize: 11, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {detalle.map((item, index) => (
                  <tr key={index} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <td style={{ padding: "10px 12px", fontSize: 13, color: "#fff" }}>{item.producto}</td>
                    <td style={{ padding: "10px 12px", fontSize: 13, color: "#6B7280" }}>
                      ${Number(item.precio).toLocaleString("es-CO", { minimumFractionDigits: 2 })}
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: 13, color: "#6B7280" }}>{item.cantidad}</td>
                    <td style={{ padding: "10px 12px", fontSize: 13, color: "#34D399", fontWeight: 600 }}>
                      ${(Number(item.cantidad) * Number(item.precio)).toLocaleString("es-CO", { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="3" style={{ padding: "12px", fontSize: 13, color: "#6B7280", fontWeight: 600, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                    Total General
                  </td>
                  <td style={{ padding: "12px", fontSize: 16, color: "#34D399", fontWeight: 700, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                    ${totalGeneral.toLocaleString("es-CO", { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              </tfoot>
            </table>
          )}

          <button
            onClick={() => navigate("/compras")}
            style={{ marginTop: 20, padding: "8px 20px", background: "transparent", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, color: "rgba(255,255,255,0.5)", fontSize: 13, cursor: "pointer" }}
          >
            ← Volver a Compras
          </button>

        </div>
      </div>
    </div>
  );
};

export default DetalleCompra;