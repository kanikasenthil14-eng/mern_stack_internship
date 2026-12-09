/*
import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
    return (
    <div className="w-48 h-118 bg-gray-200 p-5">
        <h2 className="font-bold">Menu</h2>
        <Link className="mt-3">DashBoard</Link>
        <Link className="mt-3">Students</Link>
        <Link className="mt-3">Students</Link>
        <Link className="mt-3">Settings</Link>
    </div>
    )
}

export default Sidebar
*/

/*
//add to=
import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
    return (
    <div className="w-48 h-118 bg-gray-200 p-5 flex flex-col">
        <h2 className="font-bold">Menu</h2>
        <Link to="/"className="mt-3">DashBoard</Link>
        <Link to="/about"className="mt-3">About</Link>
        <Link to="/students"className="mt-3">Students</Link>
        <Link to="/settings"className="mt-3">Settings</Link>
    </div>
    )
}

export default Sidebar
*/


//checking ErrorBoundary
import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
    return (
    <div className="w-48 min-h-screen bg-gray-200 p-5 flex flex-col">
        <h2 className="font-bold">Menu</h2>
        <Link to="/register" className="mt-3 hover:underline">Register</Link>
        <Link to="/login" className="mt-3 hover:underline">Login</Link>
        <Link to="/"className="mt-3 hover:underline">DashBoard</Link>
        {/*<Link to="/about"className="mt-3 hover:underline">About</Link>*/}
        <Link to="/students"className="mt-3 hover:underline">Furniture</Link>
        <Link to="/chatbot" className="mt-3 hover:underline">AI Chatbot</Link>
        {/*<Link to="/settings"className="mt-3 hover:underline">Settings</Link>*/}
        <Link to="/crash"className="mt-3 hover:underline">Crash test</Link>
    </div>
    )
}

export default Sidebar
