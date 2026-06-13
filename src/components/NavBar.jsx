import React from "react";
import "../App.css";
import logo from "../assets/logo.webp";

const NavBar=()=>{

    return (
        <div className="navbar">
            <img src={logo} alt="logo" className="logo"/>
            <ul>
                <li>MENU</li>
                <li>LOCATION</li>
                <li>ABOUT</li>
                <li>CONTACT</li>
            </ul>
            <button className="loginBtn common-btn">LOGIN</button>
        </div>
    );
};

export default NavBar;