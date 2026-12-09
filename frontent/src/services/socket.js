import { io } from "socket.io-client";

//Connect React to backend
const socket=io(import.meta.env.VITE_SOCKET_URL,{//("http://localhost:5000",{
    withCredentials:true,
    autoConnect:false//for deploying
});


// if the connection fails, it will show an error message
//  //Connect to backend
//         socket.on("connect",()=>{
//             console.log("connected to socket",socket.id);
//         });

//         //Check connection error
//         socket.on("connect_error",(error)=>{
//             console.log("Connection Error:",err.message);
//         });


export default socket;