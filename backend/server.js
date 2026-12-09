// import app from "./app.js"
// const PORT=5000;
// app.listen(PORT,()=>{
//     console.log(`server running on Port ${PORT}`)
// })



//import dn from "node:dns";
// dnsPrefetchControl.setServer(["8.8.8.8","8.8.4.4"]);
// import dotenv from "dotenv";

// dotenv.config();

// import app from "./app.js"
// import connectDB from "./config/db.js"

// const PORT=process.env.PORT || 5000;

// async function startServer(){
//     await connectDB();

//     app.listen(PORT,()=>{
//         console.log(`Server running on Port ${PORT}`)
//     });
// }

// startServer();



//after web socket
//import dn from "node:dns";
//dns.setServers(["8.8.8.8","8.8.4.4"])

import dotenv from "dotenv";

dotenv.config();

import { createServer } from "node:http";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";

import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT || 5000;

//Create HTTP server
const server=createServer(app);

//Attach Socket.IO to the HTTP server
const io=new Server(server,{
    cors:{
        origin:process.env.CLIENT_URL,//[
           // "http://localhost:5173",
           // "http://localhost:5174"
        //],
        credentials:true
    }
});

//Check JWT  before allowing connection
io.use(socketAuth);


//when frontend connects
io.on("connection",(socket)=>{//io.on is one of the even listener
    console.log("User connected:",socket.id);

    //when frontend disconnects
    socket.on("disconnect",()=>{
        console.log("User disconnected:");
    });
});

//Start Backend
async function startServer() {
    await connectDB();

    server.listen(PORT,"0.0.0.0", () => {
        console.log(`Server running on Port ${PORT}`);
    });
}

startServer();
