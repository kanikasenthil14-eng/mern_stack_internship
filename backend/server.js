// import app from "./app.js"
// const PORT=5000;
// app.listen(PORT,()=>{
//     console.log(`server running on Port ${PORT}`)
// })


//import dn from "node:dns";
// dnsPrefetchControl.setServer(["8.8.8.8","8.8.4.4"]);
import dotenv from "dotenv";

dotenv.config();

import app from "./app.js"
import connectDB from "./config/db.js"

const PORT=process.env.PORT || 5000;

async function startServer(){
    await connectDB();

    app.listen(PORT,()=>{
        console.log(`Server running on Port ${PORT}`)
    });
}

startServer();