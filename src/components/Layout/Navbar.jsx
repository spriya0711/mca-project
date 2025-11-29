import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'


export default function Navbar() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()


    function handleLogout() {
        logout()
        navigate('/login')
    }
    return (
        <nav className="navbar">
            <div className="nav-left">
                <Link to="/dashboard" className="brand">Online Voting</Link>
            </div>


            <div className="nav-right">
                {user ? (
                    <>
                        <Link to="/elections">Elections</Link>
                        <Link to="/profile">{user.name || 'Profile'}</Link>
                        <button className="btn-link" onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    )
}