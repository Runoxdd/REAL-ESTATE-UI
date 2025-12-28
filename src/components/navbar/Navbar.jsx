import { useState } from "react";
import "./navbar.scss"

function Navbar(){
    const [open,setOpen] = useState(false)
return(
    <nav>
        <div className="left">
            <a href="" className="logo navbarleft">
                <img src="/logo.png" alt="" />
                <span className="">PrimeNest</span>
            </a>
            <a href="" className="navbarleft">Home</a>
            <a href="" className="navbarleft">About</a>
            <a href="" className="navbarleft">Contacts</a>
            <a href="" className="navbarleft">Agents</a>
        </div>
        <div className="right">
            <a href="/" className="signin">Sign In</a>
            <a href="/" className="register">Sign Up</a>
            <div className="menuIcon">
               <img src="/menu.png" alt="" onClick={()=>setOpen((prev) => !prev)}/> 
            </div>
            <div className={open ? "menu active" : "menu"}>
            <a href="" >Home</a>
            <a href="" >About</a>
            <a href="" >Contact</a>
            <a href="" >Agents</a>
            <a href="" >Sign In</a>
            <a href="" >Sign up</a>
            </div>
        </div>
        
    </nav>
)


}

export default Navbar;