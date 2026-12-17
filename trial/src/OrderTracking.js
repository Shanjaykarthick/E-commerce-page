import React, { useState, useEffect } from "react";
import axios from "axios";

function OrderTracking() {
    const [orders, setOrders] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        axios.get("http://localhost:5000/orders")
            .then((res) => setOrders(res.data))
            .catch((err) => console.log(err));
    }, []);

    const filtered = orders.filter((item) =>
        item.orderId?.toLowerCase().includes(search.toLowerCase())
    );
    const steps = ["Order Placed", "Shipped", "Out for Delivery", "Delivered"];

    const styles = {
        container: {
            maxWidth: "850px",
            margin: "30px auto",
            padding: "20px",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        },
        headerSection: {
            textAlign: "center",
            marginBottom: "30px"
        },
        heading: {
            color: "#2c3e50",
            fontSize: "28px",
            marginBottom: "15px"
        },
        searchInput: {
            padding: "12px 20px",
            width: "100%",
            maxWidth: "400px",
            borderRadius: "50px",
            border: "1px solid #ced4da",
            fontSize: "15px",
            outline: "none",
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.05)"
        },
        card: {
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            padding: "25px",
            marginBottom: "25px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
            border: "1px solid #eef0f2"
        },
        cardTop: {
            display: "flex",
            alignItems: "center",
            gap: "20px",
            borderBottom: "1px solid #f0f0f0",
            paddingBottom: "20px",
            marginBottom: "25px",
            flexWrap: "wrap"
        },
        productImg: {
            width: "85px",
            height: "85px",
            objectFit: "cover",
            borderRadius: "10px",
            border: "1px solid #dee2e6"
        },
        details: {
            flex: 1
        },
        orderIdBadge: {
            display: "inline-block",
            backgroundColor: "#e8f2ff",
            color: "#007bff",
            padding: "4px 12px",
            borderRadius: "20px",
            fontSize: "13px",
            fontWeight: "700",
            marginBottom: "8px"
        },
        productTitle: {
            margin: "0 0 6px 0",
            fontSize: "20px",
            color: "#2c3e50"
        },
        metaText: {
            margin: "3px 0",
            fontSize: "14px",
            color: "#6c757d"
        },
        priceTag: {
            fontSize: "20px",
            fontWeight: "700",
            color: "#28a745"
        },
        stepperContainer: {
            display: "flex",
            justifyContent: "space-between",
            position: "relative",
            paddingTop: "5px"
        },
        stepItem: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            flex: 1,
            position: "relative"
        },
        connectorLine: (isBlue) => ({
            position: "absolute",
            top: "15px",
            left: "50%",
            width: "100%",
            height: "4px",
            backgroundColor: isBlue ? "#007bff" : "#e0e0e0",
            zIndex: 0,
            transition: "background-color 0.3s ease"
        }),
        circle: (isCompleted, isCurrent) => ({
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            backgroundColor: isCompleted ? "#007bff" : "#ffffff",
            border: isCompleted ? "2px solid #007bff" : "2px solid #ced4da",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
            fontSize: "14px",
            zIndex: 1,
            boxShadow: isCurrent ? "0 0 0 4px rgba(0, 123, 255, 0.2)" : "none"
        }),
        stepLabel: (isCompleted, isCurrent) => ({
            marginTop: "10px",
            fontSize: "13px",
            textAlign: "center",
            fontWeight: isCurrent ? "700" : isCompleted ? "600" : "400",
            color: isCurrent ? "#007bff" : isCompleted ? "#2c3e50" : "#888888"
        }),
        emptyState: {
            textAlign: "center",
            color: "#6c757d",
            padding: "40px",
            backgroundColor: "#ffffff",
            borderRadius: "10px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2 style={styles.heading}>Track Your Order</h2>
                <input
                    type="text"
                    placeholder="Search by Order ID (e.g., ORD101)..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={styles.searchInput}
                />
            </div>

            {filtered.length === 0 ? (
                <div style={styles.emptyState}>No orders found matching "{search}"</div>
            ) : (
                filtered.map((item) => {
                    const currentStep = steps.indexOf(item.status);

                    return (
                        <div key={item._id} style={styles.card}>
                            <div style={styles.cardTop}>
                                {item.image && (
                                    <img
                                        src={item.image}
                                        alt={item.productName}
                                        style={styles.productImg}
                                    />
                                )}
                                <div style={styles.details}>
                                    <span style={styles.orderIdBadge}>Order #{item.orderId}</span>
                                    <h3 style={styles.productTitle}>{item.productName}</h3>
                                    <p style={styles.metaText}>Customer: <strong>{item.customerName}</strong></p>
                                </div>
                                {item.price && (
                                    <div style={styles.priceTag}>₹{item.price}</div>
                                )}
                            </div>

                            <div style={styles.stepperContainer}>
                                {steps.map((step, index) => {
                                    const isCompleted = index <= currentStep;
                                    const isCurrent = index === currentStep;
                                    const isLineBlue = index < currentStep;

                                    return (
                                        <div key={step} style={styles.stepItem}>
                                            {index < steps.length - 1 && (
                                                <div style={styles.connectorLine(isLineBlue)} />
                                            )}
                                            <div style={styles.circle(isCompleted, isCurrent)}>
                                                {isCompleted ? "✓" : index + 1}
                                            </div>
                                            <span style={styles.stepLabel(isCompleted, isCurrent)}>
                                                {step}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })
            )}
        </div>
    );
}

export default OrderTracking;
