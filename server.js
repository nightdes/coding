const express=require('express');
const app= express();
app.get('/',(req,res)=>{
    res.send("This is the server that we have just created  ##express server😁😁😁😁😁")
})

const port= 3000;
app.listen(port,()=>{
    console.log('Server running on port http://localhost:3000')
})