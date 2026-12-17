import React from "react";
import Paper from '@mui/material/Paper';
import Badge from "@mui/material/Badge";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating"
function ProductCard({ product }) {
    return (
        <div aria-label="show 4 unread messages" style={{ bordercolor: "black 5px", margin: "100px", marginTop: "50px", Align: "center" }}>

            <Badge badgeContent={4} color="primary">
                <Paper elevation={16} style={{ width: '400px', Align: "center", padding: '10', textAlign: 'center' }}>

                    <img src={product.image} alt={product.title} width="100" />
                    <h3>{product.title}</h3>
                    <p>Price: ${product.price}</p>
                    <Rating name="half-rating" defaultValue={5.0} precision={2.5} />
                    <br /><br />
                    <Button variant="contained">BUY NOW</Button>
                </Paper>
            </Badge>
        </div>
    );
}

export default ProductCard;

//<style>.btn{padding:10px 20px;color:#fff;background:#007bff;border:none;}</style><button class="btn">Click Me</button>
