import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../services/auth.service';
import { toast } from 'react-toastify';
const Navbar = () => {
    const navigate=useNavigate();
    const handleLogout=async()=>{
        const response=await logout();
        console.log(response);
        if(response && response.status===200){
            sessionStorage.clear();
            toast.error(response.data.message);
            navigate("/login");
        }
        
    }
    return (

        <nav className="navbar navbar-expand-lg navbar-light bg-dark">
            <Link className="navbar-brand text-light" href="#">Navbar</Link>
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav mr-auto">
                    <li className="nav-item active">
                        <Link className="nav-link text-light" to="/">Home </Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link text-light" to="/about">About</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link text-light" to="/contact">Contact</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link text-light" to="/login">Login</Link>
                    </li>
                    <li className="nav-item">
                        <button 
                        onClick={handleLogout}
                        className="nav-link text-light btn btn-secondary" >Logout</button>
                    </li>
                </ul>
                
            </div>
        </nav>
    )
}

export default Navbar