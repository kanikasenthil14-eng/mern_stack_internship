// import Student from "../model/Student.js ";
// import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
// import bcrypt from "bcryptjs"
// import jwt from "jsonwebtoken";
// import logger from "../utils/logger.js";

// // GET all students
// export const getStudents = async (req, res) => {
//   try {
//     const students = await Student.find();

//     //Audit log
//     logger.info("All students fetched");
//     res.status(200).json(students);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // POST - Add student
// // export const addStudents = async (req, res) => {
// //   try {
// //     const student = await Student.create(req.body);
// //     res.status(201).json(student);
// //   } catch (err) {
// //     res.status(400).json({ message: err.message });
// //   }
// // };
// export const addStudents = async (req, res) => {
//   try {
//     let imageUrl="";
//     let imagePublicId;
    
//     if(req.file){
//       const result=await uploadToCloudinary(req.file.buffer);
//       imageUrl=result.secure_url;
//       imagePublicId=result.public_id;
//     }// else{
//     //   return res.status(400).json({
//     //     message: "no file uploaded"
//     //   });
//     // }
//     //save 
//     const student = await Student.create({
//       name: req.body.name,
//       email: req.body.email,
//       department: req.body.department,
//       age: req.body.age,
//       password:await bcrypt.hash(req.body.password,10),
//       imageUrl: imageUrl,
//       imagePublicId: imagePublicId
//     });

//     //Audit log
//     logger.info("Student added",{
//       studentID:student._id
//     })
//     if(!student){
//       return res.status(400).json({
//         message:"Failed to create student"
//       });
//     }else{
//       return res.status(201).json({
//         message:"Student created successfully",student});
//     }
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // GET one student
// export const getStudentById = async (req, res) => {
//   try {
//     const student = await Student.findById(req.params.id);

//     if (!student) {
//       return res.status(404).json({
//         message: "Student not found"
//       });
//     }
//     //Audit log
//     logger.info("Student displayed",{
//       studentID:student._id
//     })

//     res.status(200).json(student);
//   } catch (err) {
//     logger.error("Error adding stident",{
//       error:err.message,
//       email:req.body.email
//     });
//     res.status(500).json({ message: err.message });
//   }
// };

// // PUT - Update student
// export const updateStudent = async (req, res) => {
//   try {
//     const student = await Student.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true, runValidators: true }
//     );

//     if (!student) {
//       return res.status(404).json({
//         message: "Student not found"
//       });
//     }
//     //Audit log
//     logger.info("Student updated",{
//       studentID:student._id
//     })
//   res.status(200).json(student);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };

// // DELETE student
// export const deleteStudent = async (req, res) => {
//   try {
//     const student = await Student.findByIdAndDelete(req.params.id);

//     if (!student) {
//       return res.status(404).json({
//         message: "Student not found"
//       });
//     }
//     //Audit log
//     logger.info("Student deleted",{
//       studentID:student._id
//     })
//     res.status(200).json({
//       message: "Deleted successfully"
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


// //Register student
// export const registerStudent=async(req,res)=>{
//   try{

//     //Convert plan password into hash
//     const hashedPassword=await bcrypt.hash(
//       req.body.password,10
//     );

//     //save student in MongoDB
//     const student=await Student.create({
//       name : req.body.name,
//       email : req.body.email,
//       department : req.body.department,
//       age : req.body.age,
//       password:hashedPassword,
//       role:"student"
//       //role:"admin"
//     });
    
//     //Audit log
//     logger.info("Student registered",{
//       studentID:student._id
//     })

//     res.status(201).json({
//       message:"Registration successful"
//     });

//   }catch(error){
//     res.status(500).json({ message: error.message});
//   }
// };

// //Student login
// export const loginStudent = async(req,res)=>{
//   try{
//     //find student by email
//     const student=await Student.findOne(
//       {email:req.body.email}).
//       select("+password");

//     if(!student){
//       return res.status(404).json({
//         message:"student not found"
//       });
//     }
//     //check password
//     const isMatch=await bcrypt.compare(
//       req.body.password,
//       student.password
//     );

//     if(!isMatch){
//       return res.status(401).json({
//         message:"Invalid password"
//       });
//     }

//     //Audit log
//     logger.info("Student logged in",{
//       studentID:student._id,
//       email:student.email
//     });


//     //create jwt token
//     // const token=jwt.sign(
//     //     { id:student._id, name:student.name},
//     //     process.env.JWT_SECRET,
//     //     {expiresIn:"1d"}
//     // );

//     const token=jwt.sign(
//         { id:student._id,
//           name:student.name,
//           role:student.role},
//         process.env.JWT_SECRET,
//         {expiresIn:"1d"}
//     );

//     //store token in HttpOnly cookie
//     res.cookie("token",token,{
//       httpOnly:true,
//       //secure:process.env.NODE_ENV==="production",
//       secure:false,//for localhost development   
//       //put true when deploying with HTTPS
//       sameSite:"lax",
//       maxAge:24*60*60*1000   //1 day  
//     });


//     res.json({
//       success:true,
//       message:"Login successful"
//     });
//     // }catch(error){
//   //   console.log("Login error:",error.response?.data);
//   //   alert(error.response?.data?.message||"Login failed");
//   // }
//     } catch (error) {
//     console.error("Login error:", error.message);

//     return res.status(500).json({
//       success: false,
//       message: error.message || "Login failed"
//     });
//   }
// };

// //get student profile
// export const getProfile=async(req,res)=>{
//   try{
//     const student=await Student.findById(
//       req.user.id
//     ).select("-password");

//     res.json({
//       success:true,
//       student
//     });

//   }catch(error){
//     res.status(500).json({
//       message:error.message
//     });
//   }
// };









import Student from "../model/Student.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

// GET all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();

    logger.info("All students fetched");

    return res.status(200).json(students);

  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};

// // POST - Add student
// export const addStudents = async (req, res) => {
//   try {
//     let imageUrl = "";
//     let imagePublicId;

//     if (req.file) {
//       const result = await uploadToCloudinary(req.file.buffer);

//       imageUrl = result.secure_url;
//       imagePublicId = result.public_id;
//     }

//     // Save student in MongoDB
//     // No password is hashed here because your
//     // existing Students.jsx form does not send one.
//     const student = await Student.create({
//       name: req.body.name,
//       email: req.body.email,
//       department: req.body.department,
//       age: req.body.age,
//       imageUrl: imageUrl,
//       imagePublicId: imagePublicId
//     });

//     logger.info("Student added", {
//       studentID: student._id
//     });

//     return res.status(201).json({
//       message: "Student created successfully",
//       student
//     });

//   } catch (err) {
//     console.error("Add student error:", err.message);

//     return res.status(500).json({
//       message: err.message
//     });
//   }
// };


// POST - Add student
export const addStudents = async (req, res) => {
  try {
    let imageUrl = "";
    let imagePublicId;

    if (!req.body.password) {
      return res.status(400).json({
        message: "Password is required"
      });
    }

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      imageUrl = result.secure_url;
      imagePublicId = result.public_id;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(
      req.body.password,
      10
    );

    // Save student in MongoDB
    const student = await Student.create({
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age,
      password: hashedPassword,
      imageUrl: imageUrl,
      imagePublicId: imagePublicId
    });

    logger.info("Student added", {
      studentID: student._id
    });

    return res.status(201).json({
      message: "Student created successfully",
      student
    });

  } catch (err) {
    console.error("Add student error:", err.message);

    return res.status(500).json({
      message: err.message
    });
  }
};


// GET one student
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    logger.info("Student displayed", {
      studentID: student._id
    });

    return res.status(200).json(student);

  } catch (err) {
    logger.error("Error displaying student", {
      error: err.message
    });

    return res.status(500).json({
      message: err.message
    });
  }
};

// PUT - Update student
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    logger.info("Student updated", {
      studentID: student._id
    });

    return res.status(200).json(student);

  } catch (err) {
    return res.status(400).json({
      message: err.message
    });
  }
};

// DELETE student
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    logger.info("Student deleted", {
      studentID: student._id
    });

    return res.status(200).json({
      message: "Deleted successfully"
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};

// REGISTER student
export const registerStudent = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(
      req.body.password,
      10
    );

    const student = await Student.create({
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age,
      password: hashedPassword,
      role: "student"
    });

    logger.info("Student registered", {
      studentID: student._id
    });

    return res.status(201).json({
      message: "Registration successful"
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// LOGIN student
export const loginStudent = async (req, res) => {
  try {
    const student = await Student.findOne({
      email: req.body.email
    }).select("+password");

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    const isMatch = await bcrypt.compare(
      req.body.password,
      student.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password"
      });
    }

    logger.info("Student logged in", {
      studentID: student._id,
      email: student.email
    });

    const token = jwt.sign(
      {
        id: student._id,
        name: student.name,
        role: student.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );
//store token in httpOnly cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,//false,
      sameSite: "none",//"lax",
      maxAge: 24 * 60 * 60 * 1000
    });

    return res.json({
      success: true,
      message: "Login successful"
    });

  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Login failed"
    });
  }
};

// GET student profile
export const getProfile = async (req, res) => {
  try {
    const student = await Student.findById(
      req.user.id
    ).select("-password");

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    return res.json({
      success: true,
      student
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

