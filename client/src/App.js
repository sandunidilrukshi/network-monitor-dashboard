import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/status");
    setDevices(res.data);
  };

  const onlineCount = devices.filter(d => d.alive).length;
  const offlineCount = devices.length - onlineCount;

  return (
    <div style={{ fontFamily: "Arial", background: "#f4f6f9", minHeight: "100vh" }}>
      
      {/* HEADER */}
      <div style={{
        background: "#1e293b",
        color: "white",
        padding: "20px",
        textAlign: "center",
        fontSize: "24px",
        fontWeight: "bold"
      }}>
        Network Monitoring Dashboard
      </div>

      {/* SUMMARY CARDS */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginTop: "20px",
        flexWrap: "wrap"
      }}>
        <Card title="Total Devices" value={devices.length} color="#3b82f6" />
        <Card title="Online" value={onlineCount} color="green" />
        <Card title="Offline" value={offlineCount} color="red" />
      </div>

      {/* TABLE */}
      <div style={{
        width: "85%",
        margin: "30px auto",
        background: "white",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        padding: "20px"
      }}>
        <h3 style={{ marginBottom: "15px" }}>Device Status</h3>

        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "center"
        }}>
          <thead style={{ background: "#111827", color: "white" }}>
            <tr>
              <th style={{ padding: "12px" }}>Name</th>
              <th>IP Address</th>
              <th>Status</th>
              <th>Response Time</th>
            </tr>
          </thead>

          <tbody>
            {devices.map((d, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px" }}>{d.name}</td>
                <td>{d.ip}</td>

                <td>
                  <span style={{
                    padding: "6px 14px",
                    borderRadius: "20px",
                    color: "white",
                    fontWeight: "bold",
                    background: d.alive ? "green" : "red"
                  }}>
                    {d.alive ? "Online" : "Offline"}
                  </span>
                </td>

                <td style={{
                  color: d.alive ? "green" : "red",
                  fontWeight: "bold"
                }}>
                  {d.alive ? `${d.time} ms` : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

/* REUSABLE CARD COMPONENT */
function Card({ title, value, color }) {
  return (
    <div style={{
      background: "white",
      padding: "20px",
      borderRadius: "10px",
      width: "180px",
      textAlign: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      <h4 style={{ marginBottom: "10px", color: "#555" }}>{title}</h4>
      <h2 style={{ color }}>{value}</h2>
    </div>
  );
}

export default App;