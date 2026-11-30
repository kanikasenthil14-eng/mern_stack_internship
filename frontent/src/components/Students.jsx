import React, { useState } from 'react'
import axios from 'axios'
import { config } from 'zod/v4/core'
import { Button } from './ui/button'
//axios
const allowedDomain="https://jsonplaceholder.typicode.com"

const api=axios.create({
  baseURL:allowedDomain
})

//domain whitelisting
api.interceptors.request.use((config)=>{
  const url=new URL(config.url,config.baseURL);
  if(url.origin!==allowedDomain){
    throw new Error("Request to unallowed domain")
  }
return config;
});

//get students
const Students = () => {
  const[students,setStudents]=useState([])
  const[name,setName]=useState("")
  const[email,setEmail]=useState("")
  const getStudents=async()=>{
    try{
      const response=await api.get("/users");
      setStudents(response.data);
    }catch(error){
      console.error("Error fetching students:",error);
    }
  };

  
  //add students
  const addStudents=async()=>{
    try{
      const response=await api.post("/users",{name:name,email:email});
      setStudents([...students,response.data]);
      setName("");
      setEmail("");
    }catch(error){
      console.error("Error adding student:",error);
    }
  }
  
  //update students
  const updateStudents=async(id, updateData)=>{
    try{
      const response=await api.put(`/users/${id}`,{name,email},updateData);
      const updatedStudents=students.map((student)=>
      student.id===id?response.data:student
      );
      setStudents(updatedStudents)
    }catch (error) {
    console.error("Error updating student:", error)
    }
  }

  //delete students
  const deleteStudents=async(id)=>{
    try{
      const response=await api.delete(`/users/$id`,{name,email});
      const deletedStudents = students.map((student)=>
      student.id===id?response.data:student
    );
      setStudents(deletedStudents)
    }catch(error){
      console.error("Error deleting student:", error)
    }
  }
  return (
    <div>
      <p className="text-xl font-semibold">Students Data</p>
      <Button onClick={getStudents}>Get Students</Button>

      <br/><br/>

      <input
      type="text"
      placeholder='enter name'
      value={name}
      onChange={(e)=>setName(e.target.value)}
      />

      {/*email*/}
      <input
      type="text"
      placeholder='enter email'
      value={email}
      onChange={(e)=>setEmail(e.target.value)}
      />
      
      <Button onClick={addStudents}>add Students</Button>
      <br/><br/>

      <ul>
        {students.map((student)=>(
          <li key={student.id}>
            <br/>
            {student.id}-{student.name}-{student.email}
            <Button onClick={()=>{
              setName(student.name),
              setEmail(student.email)}}>
              {/* <Button onClick={()=>
              setName(student.name) &
              setEmail(student.email)}> */}
                edit
            </Button>
            <Button onClick={()=>updateStudents(student.id)}>
                update
            </Button>
            <Button onClick={()=>deleteStudents(student.id)}>
              delete
            </Button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Students