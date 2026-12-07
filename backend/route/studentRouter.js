// import express from "express"
// import { 
//     getStudents,
//     addStudents,
//     getStudentById,
//     updateStudent,
//     deleteStudent }
//     from "../controller/StudentController.js"

//     const router=express.Router();
//     router.get("/",getStudents);
//     router.post("/",addStudents);
//     router.get("/id",getStudentById);
//     router.put("/:id",updateStudent);
//     router.delete("/:id",deleteStudent);

//     export default router;

//after creating validate schema in middleware







// import express from "express"
// import { 
//     getStudents,
//     addStudents,
//     getStudentById,
//     updateStudent,
//     deleteStudent }
//     from "../controller/StudentController.js"
//     import validateSchema from "../middleware/validateSchema.js"
//     import upload from "../middleware/upload.js"
//     const router=express.Router();
//     router.get("/",getStudents);
//     router.post("/",validateSchema,addStudents)
//    // router.post("/",addStudents);
//     router.get("/:id",getStudentById);
//     //router.put("/:id",updateStudent);
//     router.put("/:id",validateSchema,updateStudent);
//     router.delete("/:id",deleteStudent);
//     //router.post("/register",registerStudent);
//     //router.post("/login",loginStudent);
//     router.post("/upload",upload.single("image"),(req,res)=>{
//         if(!req.file){
//             return res.status(400).json({
//                 message:"No file uploaded"
//             });
//         }else{
//             return res.status(200).json({
//                 message:"File uploaded successfully"
//             });
//         }
//     });

//     export default router;



import express from "express"
import { 
    getStudents,
    addStudents,
    getStudentById,
    updateStudent,
    deleteStudent }
    from "../controller/StudentController.js"
import validateSchema from "../middleware/validateSchema.js"
import upload from "../middleware/upload.js"
import { registerStudent,loginStudent } from "../controller/StudentController.js"
import authMiddleware from "../middleware/authMiddleware.js"
import { getProfile } from "../controller/StudentController.js"
import roleMiddleware from "../middleware/roleMiddleware.js"

const router=express.Router();
router.get("/",getStudents);

//router.post("/",upload.single("image"),validateSchema,addStudents)
router.post("/",authMiddleware,roleMiddleware("admin"),addStudents)

//admin and student can access list
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin","student"),
    getStudents
)

// router.post("/",addStudents);

//protected route
router.get("/profile",authMiddleware,getProfile);


router.get("/:id",getStudentById);
//router.put("/:id",updateStudent);

router.put("/:id",authMiddleware,roleMiddleware("admin"),updateStudent);
router.delete("/:id",authMiddleware,roleMiddleware("admin"),deleteStudent);

router.post("/register",registerStudent);

//public route
router.post("/login",loginStudent);




router.post("/upload",upload.single("image"),(req,res)=>{
    if(!req.file){
        return res.status(400).json({
            message:"No file uploaded"
        });
    }else{
        return res.status(200).json({
            message:"File uploaded successfully"
        });
    }
});

export default router;