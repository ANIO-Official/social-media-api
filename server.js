require('dotenv').config()

const express = require('express')
const app = express()
const port = 3000

const { MongoClient } = require("mongodb");
const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

//Routes

app.get('/', async (req, res)=>{
    try{
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    res.json({ message: "Successfully connected to the database!" })
    }catch(error){
        console.error('Error: Failed to connect to database. Check URI')
        res.status(500).json({ message: "Failed to connect to the database." })
    }finally{
        await client.close();
    }
})


//Listener Start...
app.listen(port, () =>{
    console.log(`Server is running: http://localhost:${port} :)`)
})