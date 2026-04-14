import { useEffect, useState } from "react";

const Clientes = () => {
  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/clientes")
      .then(res => res.json())
      .then(data => {
        console.log("DATA:", data); // 🔥 mira esto en consola
        setClientes(data);
      })
      .catch(err => console.error("ERROR:", err));
  }, []);

  return (
    <div style={{ color: "white" }}>
      <h1>Clientes</h1>

      {clientes.length === 0 ? (
        <p>No hay clientes</p>
      ) : (
        <ul>
          {clientes.map((c) => (
            <li key={c.id}>
              {c.nombre}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Clientes;