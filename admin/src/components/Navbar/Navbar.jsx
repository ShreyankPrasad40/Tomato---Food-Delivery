import React, { useContext } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import { toast } from "react-toastify";
import {useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate=useNavigate();
  const {token, admin, setAdmin, setToken } = useContext(StoreContext);
  const logout=()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    setToken("");
    setAdmin(false);
    toast.success("Logout Successfully")
    navigate("/");
  }
  return (
    <div className="navbar">
      <img className="logo" src={assets.logo} alt="" />
      <div className="navbar-profile">
        <i className="fa-solid fa-user profile" style={{ fontSize: '28px', color: '#49557e', cursor: 'pointer' }}></i>
        <ul className="nav-profile-dropdown">
          {token && admin ? (
            <li onClick={logout}><p style={{ margin: 0 }}>Logout</p></li>
          ) : (
            <li onClick={() => navigate("/")}><p style={{ margin: 0 }}>Login</p></li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
