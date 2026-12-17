import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'

const CartPage = () => {

    const [userSchema, setUserSchema] = useState([])

    useEffect(() => {
        axios.get("http://localhost:5000/admin")
            .then((res) => { setUserSchema(res.data) })
    }, [])
    console.log(userSchema)

    return (
        <div>

            <h1>Cart Page</h1>

            {
                userSchema.map((i) => {
                    return (
                        <>
                            <p>{i.PRODUCT_NAME}</p>
                            <p>{i.ORDER_ID}</p>
                            <p>{i.ORDER_STATUS}</p>
                            <p>{i.DESCRIPTION}</p>
                            <p>{i.PRICE}</p>
                            <p>{i.CONTACT}</p>
                            <p>{i.DATE}</p>

                        </>
                    )
                })
            }




        </div>
    )
}

export default CartPage