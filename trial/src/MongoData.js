import React, { useState } from 'react';
import Paper from '@mui/material/Paper';

import axios from 'axios'
import { Button } from '@mui/material'
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { lightGreen } from '@mui/material/colors';
import { Checkbox } from '@mui/material';
import { Radio, RadioGroup, FormControlLabel } from '@mui/material';

const MongoData = () => {
    // co znst[name,setname]=useState('')
    // const[email,setemail]=useState('')
    // const[password,setpassword]=useState('')
    //or
    const [name, setname] = useState({ ORDER_NAME: '', ORDER_ID: '', ORDER_STATUS: '', DESCRIPTION: '', PRICE: '', CONTACT: '', DATE: '' })
    const handleChange = (e) => {
        setname({ ...name, [e.target.name]: e.target.value })
    }
    // const[form,setform]=useState({name:'',email:'',password:''})
    // const handleChanges=(e)=>{
    //     setname({...form,[e.target.name]:e.target.value})
    // }
    const addItem = () => {
        axios.post('http://localhost:5000/add', name)
        // axios.post('http://localhost:5000/add',form)
        //  axios.post('http://localhost:5000/addemail',{email})
        //   axios.post('http://localhost:5000/addpassword',{password})
        // console.log(name)



    }

    return (
        <>
            <Paper elevation={3} style={{ padding: 50, marginLeft: 450, marginRight: 450, marginTop: 50, backgroundColor: 'lightGreen' }}>


                <center>
                    <h3>MINI COMMERCE</h3><br></br>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>

                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ width: 110 }}>ORDER_NAME</Typography>
                            <TextField style={{ backgroundColor: 'aqua' }} onChange={handleChange} name="ORDER_NAME" placeholder="Enter your order" variant="outlined" size="small" fullWidth />
                        </Box>


                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ width: 110 }}>ORDER_ID</Typography>
                            <TextField style={{ backgroundColor: 'aqua' }} onChange={handleChange} name="ORDER_ID" placeholder="Enter your order ID" variant="outlined" size="small" fullWidth />
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ width: 110 }}>ORDER_STATUS</Typography>
                            <TextField style={{ backgroundColor: 'aqua' }} onChange={handleChange} name="ORDER_STATUS" placeholder="Enter your order status" variant="outlined" size="small" fullWidth />
                        </Box>


                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ width: 110 }}>DESCRIPTION</Typography>
                            <TextField style={{ backgroundColor: 'aqua' }} onChange={handleChange} name="DESCRIPTION" placeholder="Enter order details" variant="outlined" size="small" fullWidth />
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ width: 110 }}>PRICE</Typography>
                            <TextField style={{ backgroundColor: 'aqua' }} onChange={handleChange} name="PRICE" placeholder="order price" variant="outlined" size="small" fullWidth />
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ width: 110 }}>CONTACT</Typography>
                            <TextField style={{ backgroundColor: 'aqua' }} onChange={handleChange} name="CONTACT" placeholder="Enter your Phone" variant="outlined" size="small" fullWidth />
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ width: 110 }}>DATA OF DELIVERY</Typography>
                            <TextField s tyle={{ backgroundColor: 'aqua' }} onChange={handleChange} name="DATE" placeholder="date of delivery" variant="outlined" size="small" fullWidth />
                        </Box>

                        {/* <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ width: 110 }}>GENDER</Typography> */}



                        {/* <RadioGroup row name="gender" onChange={handleChange}>
                                <FormControlLabel value="Male" control={<Radio size="small" />} label="Male" />
                                <FormControlLabel value="Female" control={<Radio size="small" />} label="Female" />
                            </RadioGroup> */}
                        {/* </Box> */}

                        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                            <Button variant="contained" onClick={addItem}>ORDER</Button>
                        </Box>
                    </Box>
                </center>
            </Paper>



            {/* 
         <Paper elevation={3} style={{ padding: 50,marginLeft:450,marginRight:450,marginTop:50,backgroundColor: 'lightGreen'}}>

         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>NAME</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChanges} form="name" placeholder="Enter your name" variant="outlined" size="small" fullWidth />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>EMAIL</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChanges} form="email" placeholder="Enter your email" variant="outlined" size="small" fullWidth />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>PASSWORD</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChanges} form="password" placeholder="Enter your password" variant="outlined" size="small" fullWidth />
        </Box>
        </Box>
        </Paper> */}







        </>
    )

}

export default MongoData