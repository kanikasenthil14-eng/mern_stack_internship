import { io } from "socket.io-client";

//Connect React to backend
const socket=io("http://localhost:5000",{
    withCredentials:true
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