import { useEffect, useState } from "react";

const Productos = () => {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/productos")
      .then(res => res.json())
      .then(data => {
        console.log("PRODUCTOS:", data); // 🔥 para debug
        setProductos(data);
      })
      .catch(err => console.error("ERROR:", err));
  }, []);

  return (
    <div style={{ color: "white" }}>
      <h1>Productos</h1>

      {productos.length === 0 ? (
        <p>No hay productos</p>
      ) : (
        <ul>
          {productos.map((p) => (
            <li key={p.id_producto}>
              {p.nombre}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Productos;