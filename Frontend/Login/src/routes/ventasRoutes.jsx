import { useEffect, useState } from "react";

const Ventas = () => {
  const [ventas, setVentas] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/ventas")
      .then(res => res.json())
      .then(data => {
        console.log("VENTAS:", data); // 🔥 para debug
        setVentas(data);
      })
      .catch(err => console.error("ERROR:", err));
  }, []);

  return (
    <div style={{ color: "white" }}>
      <h1>Ventas</h1>

      {ventas.length === 0 ? (
        <p>No hay ventas</p>
      ) : (
        <ul>
          {ventas.map((p) => (
            <li key={p.id_venta}>
              {p.nombre}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Ventas;