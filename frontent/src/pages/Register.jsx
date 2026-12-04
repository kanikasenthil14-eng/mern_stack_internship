import {useState} from "react";
import {registerStudent} from "../services/StudentApi";
import { Button } from "../components/ui/button";

function Register(){

    const [form,setForm]=useState({
        name:"",
        email:"",
        department:"",
        age:"",
        password:""
    });

    //Update form values
    const handleChange=(e) =>{
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    //Register student
    const handleSubmit=async(e)=>{
        e.preventDefault();

        try{
            await registerStudent(form);
            alert("Registration successful!");

            // Reset registration form
            setForm({
                name: "",
                email: "",
                department: "",
                age: "",
                password: ""
            });

        }catch(error){
            alert(error.response?.data?.message||"Registration failed");
        }
    }

    return(
        <div>

            <h2 className="font-bold">Student Registration Form</h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                
                <input name="name" type="text" placeholder="Name"
                    onChange={handleChange} required />
                
                <input name="email" type="email" placeholder="Email"
                    onChange={handleChange} required />
                
                <input name="department" type="text" placeholder="Department"
                    onChange={handleChange} required />

                <input name="age" type="number" placeholder="Age"
                    onChange={handleChange} required />

                <input name="password" type="password" placeholder="Password"
                    onChange={handleChange} required />

                <Button type="submit">Register</Button>

            </form>
        </div>
    );
}

export default Register