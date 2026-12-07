import { rateLimit } from "express-rate-limit";
const aiRateLimit=rateLimit({
    //Time limit: 1 minute
    windowMs: 1 * 60 *1000,
    //Allow only 5 requests
    limit :5,
    //Sent rate limit information in headers
    standardHeaders:true,
    //Disable old headers
    legacyHeaders:false,
    //Message after reaching the limit
    message:{
        success:false,
        message:"Too many AI requests. please try again later"
    }
});

export default aiRateLimit