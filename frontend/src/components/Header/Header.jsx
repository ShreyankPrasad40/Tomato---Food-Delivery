import React from "react";
import "./Header.css";
import { assets } from "../../assets/frontend_assets/assets";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="header">
      <video className="header-video" autoPlay loop muted playsInline>
        <source src={assets.header_video} type="video/mp4" />
      </video>
      <div className="header-contents">
        <h2>Order your favourite food here</h2>
        <p>
          Choose from a diverse menu featuring a detectable array of dishes
          crafted with the finest ingredients and culinary expertise. Our
          mission is to satisfy your cravings and elevate your dining
          experience, one delicious meal at a time.
        </p>
        <Link to="/menu">
          <button>View Menu</button>
        </Link>
      </div>
    </div>
  );
};

export default Header;
