import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import Navbar from "../components/Navbar";
import "./product.css";

import BungeeJump from "../assets/product/Bungee_jump_New_Zealand.jpeg";
import GreatBarrierReef from "../assets/product/Explore_the_Great_Barrier_Reef.jpeg";
import Amazon from "../assets/product/Float_along_the_Amazon.jpeg";
import Skydive from "../assets/product/Free_fall_over_Dubai.jpeg";
import Bear from "../assets/product/Great_Bear_Rainforest.jpeg";
import Hike from "../assets/product/Heli-hike_in_British_Columbia.jpeg";
import Hop from "../assets/product/Hop_across_Botswana_on_mobile_safari.jpeg";
import Balloon from "../assets/product/Hot_air_balloon_over_Cappadocia.jpeg";
import Hunt from "../assets/product/Hunt_for_glaciers_in_Greenland.jpeg";
import Paraglide from "../assets/product/Paraglide_over_Turkeys_Blue_Lagoon.jpeg";
import Puerto from "../assets/product/puerto_iguazu.jpeg";
import Sahara from "../assets/product/sandboarding_sahara.jpeg";
import Light from "../assets/product/Sleep_under_northern_lights.jpeg";
import Surf from "../assets/product/Surf_Pipeline_Oahu.jpeg";
import Swim from "../assets/product/Swim_through_Mexicos_cenotes.jpeg";

// Package details
const packages = [
  { id: 1, name: "Bungee Jump in New Zealand", image: BungeeJump, place: "New Zealand", price: "$1200", originalPrice: "$1500" },
  { id: 2, name: "Explore the Great Barrier Reef", image: GreatBarrierReef, place: "Australia", price: "$400", originalPrice: "$500" },
  { id: 3, name: "Float Along the Amazon", image: Amazon, place: "Brazil", price: "$350", originalPrice: "$450" },
  { id: 4, name: "Skydive", image: Skydive, place: "Dubai", price: "$500", originalPrice: "$600" },
  { id: 5, name: "Bear Rainforest", image: Bear, place: "Canada", price: "$800", originalPrice: "$1000" },
  { id: 6, name: "Heli-hike", image: Hike, place: "Columbia", price: "$900", originalPrice: "$1100" },
  { id: 7, name: "Hop across Botswana", image: Hop, place: "Africa", price: "$400", originalPrice: "$500" },
  { id: 8, name: "Hot air balloon", image: Balloon, place: "Turkey", price: "$700", originalPrice: "$850" },
  { id: 9, name: "Hunt for glaciers", image: Hunt, place: "Greenland", price: "$300", originalPrice: "$400" },
  { id: 10, name: "Paraglide over Turkey", image: Paraglide, place: "Turkey", price: "$900", originalPrice: "$1050" },
  { id: 11, name: "Puerto Iguazu falls", image: Puerto, place: "Argentina", price: "$450", originalPrice: "$600" },
  { id: 12, name: "Sandboarding Sahara", image: Sahara, place: "Morocco", price: "$300", originalPrice: "$400" },
  { id: 13, name: "Northern Lights", image: Light, place: "Norway", price: "$400", originalPrice: "$500" },
  { id: 14, name: "Surf Pipeline Oahu", image: Surf, place: "Oahu's North Shore", price: "$300", originalPrice: "$350" },
  { id: 15, name: "Swim through Mexico's cenotes", image: Swim, place: "Mexico", price: "$400", originalPrice: "$500" }
];

const Product = () => {
  const [wishlist, setWishlist] = useState({});
  const navigate = useNavigate();

  const toggleWishlist = (index) => {
    setWishlist((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="product-container">
      <Navbar />
      <h2>Adventure Travel Packages</h2>
      <div className="product-list">
        {packages.map((product) => (
          <div key={product.id} className="product-card">
            <div className="wishlist-icon" onClick={() => toggleWishlist(product.id)}>
              {wishlist[product.id] ? <FaHeart className="wishlist-active" /> : <FaRegHeart />}
            </div>
            <img src={product.image} alt={product.name} className="product-image" />
            <h3>{product.name}</h3>
            <p className="place">{product.place}</p>
            <div className="price-container">
              <span className="original-price">{product.originalPrice}</span>
              <span className="discount-price">{product.price}</span>
            </div>
            <Link to={`/product/${product.id}`} className="view-details-btn">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
