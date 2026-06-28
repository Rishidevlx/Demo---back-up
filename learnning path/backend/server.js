// import express from 'express';

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post("/login",(req,res)=>{

    const {email,password} = req.body

    if(email === 'rishiaravindhaoff@gmail.com' && password === 'rishi@4693'){


        res.status(200).send(" Authorized Successfully  ");

        console.log("Succes")

    }
    else{
       res.status(401).send(" UnAuthorized Bot");
    }

    console.log(email);
    console.log(password);

});

app.get("/",(req,res)=>{
    res.send("Vaanakam da mapla backend la irundhu !! ")
})

app.listen(5000,()=>{
    console.log("Server Running Successfully ")
});

