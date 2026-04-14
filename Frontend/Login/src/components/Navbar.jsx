import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // 🔐 Cargar usuario desde localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      console.log("USER:", parsedUser); // 🔥 DEBUG
      setUser(parsedUser);
    }
  }, []);

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={styles.navbar}>
      <h3>Dashboard</h3>

      <div style={styles.right}>
        {/* 👤 Nombre dinámico */}
        <span style={styles.user}>
          {user ? user.Nombre : "User"}
        </span>

        {/* 🔥 Logout */}
        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

const styles = {
  navbar: {
    position: "fixed",
    top: 0,
    left: "0px",
    right: 0,
    height: "60px",
    background: "#020617",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
    borderBottom: "1px solid #1e293b",
    zIndex: 1000
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "15px"
  },

  user: {
    background: "#1e293b",
    padding: "5px 10px",
    borderRadius: "8px"
  },

  logout: {
    background: "#ef4444",
    border: "none",
    padding: "6px 12px",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Navbar;