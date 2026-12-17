import AdminPage from "./AdminPage";
import { useState } from "react";
import OrderTracking from "./OrderTracking";

function App() {
  const [page, setPage] = useState("tracking");

  const styles = {
    appContainer: {
      minHeight: "100vh",
      backgroundColor: "#eef2f6",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      margin: 0,
      paddingBottom: "40px"
    },
    navbar: {
      backgroundColor: "#050a30",
      padding: "18px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 4px 10px rgba(0, 0, 0, 0.15)"
    },
    brand: {
      color: "#ffffff",
      fontSize: "20px",
      fontWeight: "700",
      letterSpacing: "0.5px",
      margin: 0
    },
    navButtons: {
      display: "flex",
      gap: "12px"
    },
    button: (isActive) => ({
      padding: "10px 22px",
      borderRadius: "50px",
      border: isActive ? "none" : "1px solid rgba(255, 255, 255, 0.3)",
      backgroundColor: isActive ? "#007bff" : "transparent",
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
      boxShadow: isActive ? "0 3px 8px rgba(0, 123, 255, 0.4)" : "none",
      transition: "all 0.2s ease"
    }),
    content: {
      padding: "10px 20px"
    }
  };

  return (
    <div style={styles.appContainer}>
      <nav style={styles.navbar}>
        <h1 style={styles.brand}>OrderTrack Pro</h1>
        <div style={styles.navButtons}>
          <button
            onClick={() => setPage("tracking")}
            style={styles.button(page === "tracking")}
          >
            Customer Tracking
          </button>
          <button
            onClick={() => setPage("admin")}
            style={styles.button(page === "admin")}
          >
            Admin Panel
          </button>
        </div>
      </nav>

      <div style={styles.content}>
        {page === "tracking" ? <OrderTracking /> : <AdminPage />}
      </div>
    </div>
  );
}

export default App;
