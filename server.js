const express = require("express")
const app = express()
app.get("/users/123",(req,res)=>{
    res.json({id:123,name:"John Doe"});
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})