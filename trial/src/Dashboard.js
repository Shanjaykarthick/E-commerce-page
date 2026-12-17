import React from "react";
import ProductList from "./ProductList";

function Dashboard({ products, loading }) {
    return (
        <div>
            <center>
                <h1>Product Dashboard</h1>
            </center>
            {loading ? <p>Loading products...</p> : <ProductList products={products} />}
        </div>
    );
}

export default Dashboard;