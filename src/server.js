require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const mainRouter = require("./router/main.routes");

const app = express();
app.use(express.json());

app.use("/api", mainRouter);

async function bootstrap(){
    try{
        await mongoose.connect(process.env.dbUri);
        console.log(`DB succesfully connected !`);
        const PORT = process.env.PORT || 3000;
        app.listen (PORT, ()=> console.log(`Server is running on ${PORT}-port`))
    }catch{
        console.log(`Server failed to start`, err)
    }
}

bootstrap()