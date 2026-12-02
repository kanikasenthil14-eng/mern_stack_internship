// const errorHandler = (error,req,res,next)=>{
//     console.log(err.massage);
//     res.status(500).json({
//         "message":"something went wrong",
//         "success":false
//     })
// }

// export default errorHandler





const errorHandler = (error, req, res, next) => {
    console.log(error.message);

    const statusCode = error.statusCode || 500;

    res.status(statusCode).json({
        message: error.message || "Internal server error",
        success: false
    });
};

export default errorHandler;
