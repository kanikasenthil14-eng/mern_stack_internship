



import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "../services/StudentApi";

function Students() {

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    age: "",
    password: ""
  });

  const [editId, setEditId] = useState(null);

  // Get - Fetch students
  const fetchStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // POST - Add student
  // PUT - Update student
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const studentData = {
        ...formData,
        age: Number(formData.age)
      };

      if (editId) {
        const updateData = {
          name: studentData.name,
          email: studentData.email,
          department: studentData.department,
          age: studentData.age
        };

        await updateStudent(editId, updateData);
        alert("Student updated successfully");

      } else {
        await addStudent(studentData);
        alert("Student added successfully");
      }

      setFormData({
        name: "",
        email: "",
        department: "",
        age: "",
        password: ""
      });

      setEditId(null);
      fetchStudents();

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  // Edit student
  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      department: student.department,
      age: student.age,
      password: ""
    });

    setEditId(student._id);
  };

  // Delete student
  const handleDelete = async (id) => {
    try {
      await deleteStudent(id);
      alert("Student deleted successfully");
      fetchStudents();
    } catch (error) {
      console.log(error);
      alert("Error deleting student");
    }
  };

  // Cancel update
  const handleCancel = () => {
    setEditId(null);

    setFormData({
      name: "",
      email: "",
      department: "",
      age: "",
      password: ""
    });
  };

  return (
    <div style={{ padding: "30px" }}>

      <h1 className="font-semibold text-xl">
        Student management System
      </h1>

      <h2 className="font-semibold">
        {editId ? "Update Student" : "Add Student"}
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="department"
          placeholder="Enter Department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
          min="18"
          max="50"
          required
        />

        <br /><br />

        {!editId && (
          <>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
            />

            <br /><br />
          </>
        )}

        <Button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </Button>

        {editId && (
          <Button
            type="button"
            onClick={handleCancel}
          >
            Cancel
          </Button>
        )}

      </form>

      <hr />

      <h2 className="font-semibold">Student List</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.department}</td>
              <td>{student.age}</td>

              <td>
                <Button onClick={() => handleEdit(student)}>
                  Edit
                </Button>

                <Button onClick={() => handleDelete(student._id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default Students;









// import React, { useState } from 'react'
// import axios from 'axios'
// import { config } from 'zod/v4/core'
// import { Button } from './ui/button'
// //axios
// const allowedDomain="https://jsonplaceholder.typicode.com"

// const api=axios.create({
//   baseURL:allowedDomain
// })

// //domain whitelisting
// api.interceptors.request.use((config)=>{
//   const url=new URL(config.url,config.baseURL);
//   if(url.origin!==allowedDomain){
//     throw new Error("Request to unallowed domain")
//   }
// return config;
// });

// //get students
// const Students = () => {
//   const[students,setStudents]=useState([])
//   const[name,setName]=useState("")
//   const[email,setEmail]=useState("")
//   const getStudents=async()=>{
//     try{
//       const response=await api.get("/users");
//       setStudents(response.data);
//     }catch(error){
//       console.error("Error fetching students:",error);
//     }
//   };

  
//   //add students
//   const addStudents=async()=>{
//     try{
//       const response=await api.post("/users",{name:name,email:email});
//       setStudents([...students,response.data]);
//       setName("");
//       setEmail("");
//     }catch(error){
//       console.error("Error adding student:",error);
//     }
//   }
  
//   //update students
//   const updateStudents=async(id, updateData)=>{
//     try{
//       const response=await api.put(`/users/${id}`,{name,email},updateData);
//       const updatedStudents=students.map((student)=>
//       student.id===id?response.data:student
//       );
//       setStudents(updatedStudents)
//     }catch (error) {
//     console.error("Error updating student:", error)
//     }
//   }

//   //delete students
//   const deleteStudents=async(id)=>{
//     try{
//       const response=await api.delete(`/users/$id`,{name,email});
//       const deletedStudents = students.map((student)=>
//       student.id===id?response.data:student
//     );
//       setStudents(deletedStudents)
//     }catch(error){
//       console.error("Error deleting student:", error)
//     }
//   }
//   return (
//     <div>
//       <p className="text-xl font-semibold">Students Data</p>
//       <Button onClick={getStudents}>Get Students</Button>

//       <br/><br/>

//       <input
//       type="text"
//       placeholder='enter name'
//       value={name}
//       onChange={(e)=>setName(e.target.value)}
//       />

//       {/*email*/}
//       <input
//       type="text"
//       placeholder='enter email'
//       value={email}
//       onChange={(e)=>setEmail(e.target.value)}
//       />
      
//       <Button onClick={addStudents}>add Students</Button>
//       <br/><br/>

//       <ul>
//         {students.map((student)=>(
//           <li key={student.id}>
//             <br/>
//             {student.id}-{student.name}-{student.email}
//             <Button onClick={()=>{
//               setName(student.name),
//               setEmail(student.email)}}>
//               {/* <Button onClick={()=>
//               setName(student.name) &
//               setEmail(student.email)}> */}
//                 edit
//             </Button>
//             <Button onClick={()=>updateStudents(student.id)}>
//                 update
//             </Button>
//             <Button onClick={()=>deleteStudents(student.id)}>
//               delete
//             </Button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default Students