import { useEffect, useState } from "react";


const Proveedores = () => {
  const [proveedores, setProveedores] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/proveedores")
      .then(res => res.json())
      .then(data => {
        console.log("PROVEEDORES:", data);
        setProveedores(data);
      })
      .catch(err => console.error("ERROR:", err));
  }, []);

  return (
    <div style={{ color: "white" }}>
      <h1>Proveedores</h1>

      {proveedores.length === 0 ? (
        <p>No hay proveedores</p>
      ) : (
        <ul>
          {proveedores.map((p) => (
            <li key={p.id_proveedor}>
              {p.nombre} {p.apellido}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};



export default Proveedores;