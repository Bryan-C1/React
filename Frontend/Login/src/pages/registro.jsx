import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Registro = () => {
  // Valores del formulario de registro
  const [form, setForm] = useState({ nombre: "", correo: "", password: "" });

  // Navegación entre páginas
  const navigate = useNavigate();

  // Envía los datos al servidor para crear la cuenta
  const handleRegistro = async (e) => {
    e.preventDefault();
    if (!form.nombre || !form.correo || !form.password) {
      alert("Todos los campos son obligatorios");
      return;
    }
    try {
      const res = await fetch("http://localhost:3000/api/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        alert("Cuenta creada correctamente ✅");
        navigate("/login");
      } else {
        alert(data.message || "Error al registrarse ❌");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error conectando con el servidor ❌");
    }
  };

  return (
    // 🔹 Fondo oscuro que ocupa toda la pantalla
    <div style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#020617" }}>

      {/* 🔹 Tarjeta central del formulario */}
      <div style={{ background: "#0f172a", padding: "40px", borderRadius: "16px", width: "340px", border: "1px solid rgba(255,255,255,0.07)" }}>

        {/* 🔹 Ícono y título */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#34d399,#059669)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", fontSize: 22 }}>
            👤
          </div>
          <h2 style={{ color: "#fff", fontSize: 20, fontWeight: 600, margin: 0 }}>Crear Cuenta</h2>
          <p style={{ color: "#6B7280", fontSize: 13, marginTop: 6 }}>Completa los datos para registrarte</p>
        </div>

        {/* 🔹 Formulario de registro */}
        <form onSubmit={handleRegistro} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { label: "Nombre",      key: "nombre",   type: "text",     placeholder: "Tu nombre completo" },
            { label: "Correo",      key: "correo",   type: "email",    placeholder: "correo@ejemplo.com"  },
            { label: "Contraseña",  key: "password", type: "password", placeholder: "Mínimo 6 caracteres" },
          ].map(({ label, key, type, placeholder }) => (
            <div key={key} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 500 }}>{label}</label>
              <input
                type={type}
                placeholder={placeholder}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                style={{ padding: "10px 14px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", background: "#020617", color: "#fff", fontSize: 13, outline: "none" }}
              />
            </div>
          ))}

          {/*  Botón para enviar el formulario */}
          <button type="submit"
            style={{ marginTop: 6, padding: "11px", background: "#059669", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>
            Registrarse
          </button>
        </form>

        {/* Link para ir al login si ya tiene cuenta */}
        <p style={{ color: "#94a3b8", marginTop: 20, fontSize: 13, textAlign: "center" }}>
          ¿Ya tienes cuenta?{" "}
          <span style={{ color: "#34d399", cursor: "pointer", fontWeight: 600 }} onClick={() => navigate("/login")}>
            Inicia sesión
          </span>
        </p>
      </div>
    </div>
  );
};

export default Registro;