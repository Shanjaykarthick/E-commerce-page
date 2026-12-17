import React, { useState } from "react";

const Product = ({ products, onPlaceOrder }) => {
    const [customerName, setCustomerName] = useState("");

    const handleOrder = (product) => {
        if (!customerName.trim()) {
            alert("Please enter your name before placing an order.");
            return;
        }

        onPlaceOrder({
            customerName: customerName.trim(),
            productName: product.name,
            status: "Order Placed",
        });

        setCustomerName("");
    };

    return (
        <div>
            <div className="section-header">
                <h1>Available Products</h1>
                <input
                    type="text"
                    placeholder="Enter your name..."
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="input-box"
                />
            </div>

            <div className="grid">
                {products.map((product) => (
                    <div key={product.id} className="card">
                        <h3>{product.name}</h3>
                        <p className="price">₹{product.price}</p>
                        <button className="btn-primary" onClick={() => handleOrder(product)}>
                            Order Now
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Product;
