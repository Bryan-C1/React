import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/" },
    { name: "Clientes", path: "/clientes" },
    { name: "Productos", path: "/productos" },
    { name: "Ventas", path: "/ventas" },
    { name: "Proveedores", path: "/proveedores" }
  ];

  return (
    <div style={styles.sidebar}>
      <h2>Mi App</h2>

      <ul style={styles.menu}>
        {menu.map((item, i) => (
          <li key={i}>
            <Link
              to={item.path}
              style={{
                ...styles.link,
                background:
                  location.pathname === item.path ? "#1e293b" : "transparent"
              }}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "240px",
    height: "100vh",
    background: "#020617",
    color: "#fff",
    padding: "20px",
    position: "fixed"
  },

  menu: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px"
  },

  link: {
    display: "block",
    padding: "10px",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "8px"
  }
};

export default Sidebar;