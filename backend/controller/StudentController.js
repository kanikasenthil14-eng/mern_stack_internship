import Student from "../model/Student.js ";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js ";
import bcrypt from "bcryptjs"


// GET all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST - Add student
// export const addStudents = async (req, res) => {
//   try {
//     const student = await Student.create(req.body);
//     res.status(201).json(student);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };
export const addStudents = async (req, res) => {
  try {
    let imageUrl="";
    let imagePublicId;
    
    if(req.file){
      const result=await uploadToCloudinary(req.file.buffer);
      imageUrl=result.secure_url;
      imagePublicId=result.public_id;
    }// else{
    //   return res.status(400).json({
    //     message: "no file uploaded"
    //   });
    // }
    const student = await Student.create({
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age,
      imageUrl: imageUrl,
      imagePublicId: imagePublicId
    });
    if(!student){
      return res.status(400).json({
        message:"Failed to create student"
      });
    }else{
      return res.status(201).json({
        message:"Student created successfully",student});
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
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

    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT - Update student
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }
  res.status(200).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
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

    res.status(200).json({
      message: "Deleted successfully"
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


//Register student
export const registerStudent=async(req,res)=>{
  try{

    //Convert plan password into hash
    const hashedPassword=await bcrypt.hash(
      req.body.password,10
    );

    //save student in MongoDB
    const student=await Student.create({
      name : req.body.name,
      email : req.body.email,
      department : req.body.department,
      age : req.body.age,
      password:hashedPassword,
      role:"student"
    });

    res.status(201).json({
      message:"Registration successful"
    });

  }catch(error){
    res.status(500).json({ message: error.message});
  }
};