// import express from "express";
// import helmet from "helmet";
// import errorHandler from "./middleware/errorHandler.js";

// const app=express();
// //read json  data from request body
// app.use(express.json());//reseve and send data in json format
// //add security header
// app.use(helmet());

// //simple api route
// app.get("/api/student",(req,res)=>{
//     res.json({
//         "message":"student api routes"
//     })
// })



import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js"
import cors from "cors";
import cookieParser from "cookie-parser"
import aiRouter from "./route/aiRouter.js"

const app=express();

app.use(cors({
    origin:process.env.CLIENT_URL, //"http://localhost:5173",
    credentials: true
}));


//read json  data from request body
app.use(express.json());//reseve and send data in json format


//read cookies
app.use(cookieParser());

//add security header
app.use(helmet());
app.use("/api/students",studentRouter)//end point        after creating router folder

app.use("/api/ai",aiRouter)

//simple api route
app.get("/api/student",(req,res)=>{
    res.json({
        "message":"student api"
    })
})
app.get("/health",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"backend is running"
    });
});
app.use(errorHandler);


export default app;



