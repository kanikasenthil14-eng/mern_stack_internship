import React from 'react'
import { Link } from 'react-router-dom'
function Navbar(){
    return (
    <nav className="bg-blue-500 text-2xl p-4 text-white">
        <h1 className="font-bold">Student Management System</h1>
        <Link to="/register"className="p-4 mt-3 hover:underline">Register</Link>
        <Link to="/login" className="p-4 mt-3 hover:underline">Login</Link>
        <Link to="/"className="p-4 mt-3 hover:underline">DashBoard</Link>
        {/*<Link to="/about"className="p-4 mt-3 hover:underline">About</Link>*/}
        <Link to="/students"className="p-4 mt-3 hover:underline">Students</Link>
        {/*<Link to="/settings"className="p-4 mt-3 hover:underline">Settings</Link>*/}
    </nav>
    )
}

export default Navbar