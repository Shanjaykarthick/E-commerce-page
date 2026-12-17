import React, { useState, useEffect } from "react";
import axios from "axios";

function AdminPage() {
    const [orders, setOrders] = useState([]);
    const [orderId, setOrderId] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [productName, setProductName] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");

    const getOrders = () => {
        axios.get("http://localhost:5000/orders")
            .then((res) => setOrders(res.data))
            .catch((err) => console.log(err));
    };

    useEffect(() => {
        getOrders();
    }, []);

    const addOrder = (e) => {
        e.preventDefault();
        axios.post("http://localhost:5000/orders", {
            orderId,
            customerName,
            productName,
            price,
            image
        })
            .then(() => {
                setOrderId("");
                setCustomerName("");
                setProductName("");
                setPrice("");
                setImage("");
                getOrders();
            })
            .catch((err) => alert("Error: " + err.message));
    };

    const updateStatus = (id, status) => {
        axios.put(`http://localhost:5000/orders/${id}`, { status })
            .then(() => getOrders())
            .catch((err) => alert("Error: " + err.message));
    };

    // Inline Styles
    const styles = {
        container: {
            maxWidth: "1100px",
            margin: "30px auto",
            padding: "25px",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            backgroundColor: "#f8f9fa",
            borderRadius: "10px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)"
        },
        heading: {
            textAlign: "center",
            color: "#2c3e50",
            marginBottom: "25px",
            fontSize: "28px"
        },
        form: {
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "30px",
            backgroundColor: "#ffffff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.05)"
        },
        input: {
            flex: "1 1 180px",
            padding: "10px 14px",
            border: "1px solid #ced4da",
            borderRadius: "6px",
            fontSize: "14px",
            outline: "none"
        },
        button: {
            padding: "10px 24px",
            backgroundColor: "#007bff",
            color: "#ffffff",
            border: "none",
            borderRadius: "50px",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 3px 6px rgba(0, 123, 255, 0.3)"
        },
        tableWrapper: {
            overflowX: "auto",
            backgroundColor: "#ffffff",
            borderRadius: "8px",
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.05)"
        },
        table: {
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left"
        },
        th: {
            backgroundColor: "#2c3e50",
            color: "#ffffff",
            padding: "14px 16px",
            fontSize: "14px",
            textTransform: "uppercase",
            letterSpacing: "0.5px"
        },
        td: {
            padding: "14px 16px",
            borderBottom: "1px solid #e9ecef",
            color: "#333333",
            fontSize: "14px",
            verticalAlign: "middle"
        },
        img: {
            width: "55px",
            height: "55px",
            objectFit: "cover",
            borderRadius: "6px",
            border: "1px solid #dee2e6"
        },
        badge: (status) => ({
            padding: "5px 10px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: "600",
            display: "inline-block",
            backgroundColor:
                status === "Delivered" ? "#d4edda" :
                    status === "Out for Delivery" ? "#fff3cd" :
                        status === "Shipped" ? "#cce5ff" : "#e2e3e5",
            color:
                status === "Delivered" ? "#155724" :
                    status === "Out for Delivery" ? "#856404" :
                        status === "Shipped" ? "#004085" : "#383d41"
        }),
        select: {
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #ced4da",
            backgroundColor: "#f8f9fa",
            fontSize: "14px",
            cursor: "pointer"
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>Admin Dashboard</h2>

            <form onSubmit={addOrder} style={styles.form}>
                <input
                    type="text"
                    placeholder="Order ID (e.g., ORD101)"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    required
                    style={styles.input}
                />
                <input
                    type="text"
                    placeholder="Customer Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                    style={styles.input}
                />
                <input
                    type="text"
                    placeholder="Product Name"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    required
                    style={styles.input}
                />
                <input
                    type="number"
                    placeholder="Price (₹)"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    style={styles.input}
                />
                <input
                    type="text"
                    placeholder="Image URL"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    required
                    style={styles.input}
                />
                <button type="submit" style={styles.button}>+ Add Order</button>
            </form>

            <div style={styles.tableWrapper}>
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Order ID</th>
                            <th style={styles.th}>Image</th>
                            <th style={styles.th}>Customer</th>
                            <th style={styles.th}>Product</th>
                            <th style={styles.th}>Price</th>
                            <th style={styles.th}>Status</th>
                            <th style={styles.th}>Change Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((item) => (
                            <tr key={item._id}>
                                <td style={{ ...styles.td, fontWeight: "600" }}>{item.orderId}</td>
                                <td style={styles.td}>
                                    {item.image ? (
                                        <img
                                            src={item.image}
                                            alt={item.productName}
                                            style={styles.img}
                                        />
                                    ) : (
                                        <span style={{ color: "#888" }}>No Image</span>
                                    )}
                                </td>
                                <td style={styles.td}>{item.customerName}</td>
                                <td style={styles.td}>{item.productName}</td>
                                <td style={{ ...styles.td, fontWeight: "600" }}>₹{item.price}</td>
                                <td style={styles.td}>
                                    <span style={styles.badge(item.status)}>{item.status}</span>
                                </td>
                                <td style={styles.td}>
                                    <select
                                        value={item.status}
                                        onChange={(e) => updateStatus(item._id, e.target.value)}
                                        style={styles.select}
                                    >
                                        <option value="Order Placed">Order Placed</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Out for Delivery">Out for Delivery</option>
                                        <option value="Delivered">Delivered</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default AdminPage;
