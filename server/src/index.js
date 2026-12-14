import express from "express";

const app=express();
const PORT = process.env.PORT || 4000;

app.get("/",(req,res)=>{
    console.log("Server is running successfully");
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
