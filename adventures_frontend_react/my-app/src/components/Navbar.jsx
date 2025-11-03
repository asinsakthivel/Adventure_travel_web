import React from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaRegHeart, FaUser, FaShoppingCart } from "react-icons/fa"; 
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">Adventure Travel</Link>
      </div>

      <div className="nav-center">
        <input type="text" placeholder="Search for adventure packages..." className="search-box" />
        <button className="search-btn"><FaSearch /></button>
      </div>

      <div className="nav-right">
        <Link to="/wishlist" className="nav-icon"><FaRegHeart /></Link>
        <Link to="/profile" className="nav-icon"><FaUser /></Link>
        <Link to="/cart" className="nav-icon"><FaShoppingCart /></Link>
      </div>
    </nav>
  );
};

export default Navbar;
