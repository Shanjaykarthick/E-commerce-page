import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'

const Datasharing = () => {
    //const [name , setName] = useState ( sessionStorage.getItem ("name") || " " )

    const [storage, setStorage] = useState(
        {
            id: sessionStorage.getItem("id") || "",
            name: sessionStorage.getItem("name") || "",
            price: sessionStorage.getItem("price") || "",
            description: sessionStorage.getItem("description") || "",
        }
    )
    const handleChange = (e) => {
        //     setName(e.target.value)
        //     sessionStorage.setItem("name" , e.target.value)
        setStorage({ ...storage, [e.target.name]: e.target.value })
        sessionStorage.setItem(e.target.name, e.target.value)
    }

    const postData = () => {
        axios.post('http://localhost:5000/addproduct', storage)
    }

    useEffect(() => {
        axios.get('http://localhost:5000/addproduct')
            .then(res => console.log(res.data))
    }, [])


    return (
        <div>
            <form onSubmit={postData}>

                <input name="id" onChange={handleChange} placeholder='ID' value={storage.id} /> <br />
                <input name="name" onChange={handleChange} placeholder='NAME' value={storage.name} /> <br />
                <input name="price" onChange={handleChange} placeholder='PRICE' value={storage.price} /> <br />
                <input name="description" onChange={handleChange} placeholder='DESCRIPTION' value={storage.description} /> <br />

                <button type="submit">POST</button>

            </form>
        </div>
    )
}

export default Datasharing