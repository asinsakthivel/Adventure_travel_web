import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import Navbar from "../components/Navbar";
import "./productdetail.css";

// Import images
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
const packages = [
  {
    id: 1,
    name: "Bungee Jumping in New Zealand",
    image: BungeeJump,
    location: "Queenstown, New Zealand",
    price: "₹1,35,000",
    originalPrice: "₹1,50,000",
    description: "Jump off the famous Kawarau Bridge for an adrenaline rush!",
    itinerary: [
      "Day 1: Arrival in Queenstown, check-in at a luxury hotel.",
      "Day 2: Briefing and safety instructions for the bungee jump.",
      "Day 3: Enjoy optional activities like skydiving or hiking.",
      "Day 4: Free day for exploring Queenstown and departure."
    ],
    inclusions: [
      "Round-trip airfare",
      "3-night luxury accommodation",
      "Bungee jump ticket",
      "Daily breakfast",
      "Local transport"
    ],
    exclusions: ["Lunch & dinner", "Personal expenses", "Travel insurance"],
    travelTips: "Wear comfortable clothing and avoid heavy meals before the jump."
  },
  {
    id: 2,
    name: "Explore the Great Barrier Reef",
    image: GreatBarrierReef,
    location: "Australia",
    price: "₹90,000",
    originalPrice: "₹1,30,000",
    description: "Explore the world's largest coral reef system with expert divers.",
    itinerary: [
      "Day 1: Arrive in Cairns and check in at a beachfront resort.",
      "Day 2: Full-day snorkeling and scuba diving tour.",
      "Day 3: Visit the Green Island and enjoy a glass-bottom boat tour.",
      "Day 4: Explore Cairns city and departure."
    ],
    inclusions: [
      "Round-trip airfare",
      "3-night ocean-view accommodation",
      "Snorkeling & diving gear",
      "Marine biologist-guided tour",
      "Breakfast & lunch"
    ],
    exclusions: ["Dinner", "Personal expenses", "Extra diving sessions"],
    travelTips: "Apply reef-safe sunscreen and bring an underwater camera."
  },
  {
    id: 3,
    name: "Float Along the Amazon",
    image: Amazon,
    location: "Brazil",
    price: "₹75,000",
    originalPrice: "₹95,000",
    description: "Cruise along the Amazon River and explore its rich biodiversity.",
    itinerary: [
      "Day 1: Arrive in Manaus and explore the city.",
      "Day 2: Board an Amazon River cruise and visit local villages.",
      "Day 3: Wildlife spotting and night safari in the rainforest.",
      "Day 4: Return to Manaus and departure."
    ],
    inclusions: [
      "Round-trip airfare",
      "Luxury river cruise accommodation",
      "All meals on board",
      "Guided jungle treks",
      "Canoe tours"
    ],
    exclusions: ["Personal expenses", "Alcoholic beverages", "Travel insurance"],
    travelTips: "Pack light, breathable clothing and insect repellent."
  },
  {
    id: 4,
    name: "Skydive in Dubai",
    image: Skydive,
    location: "Dubai, UAE",
    price: "₹1,50,000",
    originalPrice: "₹1,80,000",
    description: "Experience a thrilling freefall over the iconic Palm Jumeirah.",
    itinerary: [
      "Day 1: Arrival in Dubai and check-in at a luxury hotel.",
      "Day 2: Skydive session with professional instructors.",
      "Day 3: Desert safari and cultural experiences.",
      "Day 4: Free time and departure."
    ],
    inclusions: [
      "Round-trip airfare",
      "3-night luxury hotel stay",
      "Skydiving experience",
      "Desert safari package",
      "Daily breakfast"
    ],
    exclusions: ["Lunch & dinner", "Personal expenses", "Travel insurance"],
    travelTips: "Wear comfortable sportswear and follow safety guidelines."
  },
  {
    id: 5,
    name: "Swim through Mexico's Cenotes",
    image: Swim,
    location: "Mexico",
    price: "₹80,000",
    originalPrice: "₹1,00,000",
    description: "Explore stunning natural sinkholes with crystal-clear waters.",
    itinerary: [
      "Day 1: Arrival in Cancun and check-in at a beachfront resort.",
      "Day 2: Guided tour of famous cenotes with snorkeling.",
      "Day 3: Explore Mayan ruins and nature parks.",
      "Day 4: Relaxing beach day and departure."
    ],
    inclusions: [
      "Round-trip airfare",
      "3-night beach resort stay",
      "Snorkeling gear",
      "Local guide",
      "Breakfast & lunch"
    ],
    exclusions: ["Dinner", "Personal expenses", "Entry fees to additional cenotes"],
    travelTips: "Bring water shoes and waterproof phone cases for the best experience."
  },
    {
      id: 6,
      name: "Great Bear Rainforest Adventure",
      image: Bear,
      location: "Canada",
      price: "₹1,20,000",
      originalPrice: "₹1,50,000",
      description: "Explore the breathtaking landscapes of the Great Bear Rainforest and witness grizzly bears in the wild.",
      itinerary: [
        "Day 1: Arrive in Vancouver and transfer to Bella Coola.",
        "Day 2: Guided wildlife safari to spot bears and eagles.",
        "Day 3: Kayaking adventure in the fjords.",
        "Day 4: Cultural experiences with Indigenous communities and departure."
      ],
      inclusions: [
        "Round-trip airfare",
        "3-night eco-lodge stay",
        "Wildlife safari",
        "Kayaking tour",
        "Daily meals"
      ],
      exclusions: ["Personal expenses", "Alcoholic beverages", "Travel insurance"],
      travelTips: "Carry binoculars and wear layered clothing for changing weather."
    },
    {
      id: 7,
      name: "Heli-Hike in British Columbia",
      image: Hike,
      location: "Canada",
      price: "₹1,40,000",
      originalPrice: "₹1,70,000",
      description: "A thrilling helicopter ride followed by an unforgettable hiking experience in the Canadian wilderness.",
      itinerary: [
        "Day 1: Arrive in Vancouver and transfer to Whistler.",
        "Day 2: Helicopter ride to remote mountain trails and guided hike.",
        "Day 3: Explore Whistler village and outdoor activities.",
        "Day 4: Relax and return flight."
      ],
      inclusions: [
        "Round-trip airfare",
        "3-night mountain lodge stay",
        "Helicopter ride & guided hike",
        "Local transportation",
        "Daily breakfast"
      ],
      exclusions: ["Lunch & dinner", "Hiking gear rental", "Travel insurance"],
      travelTips: "Wear sturdy hiking boots and carry a hydration pack."
    },
    {
      id: 8,
      name: "Hop Across Botswana on Mobile Safari",
      image: Hop,
      location: "Botswana",
      price: "₹1,60,000",
      originalPrice: "₹1,90,000",
      description: "Travel across the vast Botswana wilderness on a mobile safari for an immersive wildlife experience.",
      itinerary: [
        "Day 1: Arrival in Maun and transfer to the safari camp.",
        "Day 2: Game drives in the Okavango Delta.",
        "Day 3: Bush walks and sunset river cruise.",
        "Day 4: Final safari drive and departure."
      ],
      inclusions: [
        "Round-trip airfare",
        "Luxury mobile safari accommodation",
        "All meals & game drives",
        "Professional safari guide",
        "Local transport"
      ],
      exclusions: ["Personal expenses", "Alcoholic drinks", "Travel insurance"],
      travelTips: "Bring a good camera and wear neutral-colored clothing."
    },
    {
      id: 9,
      name: "Hot Air Balloon Over Cappadocia",
      image: Balloon,
      location: "Turkey",
      price: "₹95,000",
      originalPrice: "₹1,20,000",
      description: "Enjoy a breathtaking sunrise hot air balloon ride over the fairy-tale landscapes of Cappadocia.",
      itinerary: [
        "Day 1: Arrive in Cappadocia and explore the cave dwellings.",
        "Day 2: Hot air balloon ride at sunrise followed by a city tour.",
        "Day 3: Visit underground cities and rock formations.",
        "Day 4: Relax at a Turkish spa and departure."
      ],
      inclusions: [
        "Round-trip airfare",
        "3-night cave hotel stay",
        "Hot air balloon ride",
        "Daily breakfast & dinner",
        "Guided city tour"
      ],
      exclusions: ["Lunch", "Personal expenses", "Spa treatments"],
      travelTips: "Dress warmly for the balloon ride and bring a camera."
    },
    {
      id: 10,
      name: "Hunt for Glaciers in Greenland",
      image: Hunt,
      location: "Greenland",
      price: "₹2,00,000",
      originalPrice: "₹2,40,000",
      description: "Embark on an Arctic adventure to explore the magnificent glaciers of Greenland.",
      itinerary: [
        "Day 1: Arrive in Nuuk and explore the city.",
        "Day 2: Boat tour to view massive glaciers.",
        "Day 3: Ice trekking and wildlife spotting.",
        "Day 4: Northern Lights viewing and departure."
      ],
      inclusions: [
        "Round-trip airfare",
        "3-night Arctic lodge stay",
        "Glacier exploration tour",
        "Ice trekking gear",
        "Breakfast & dinner"
      ],
      exclusions: ["Lunch", "Personal expenses", "Thermal clothing rental"],
      travelTips: "Pack warm layers and be prepared for extreme weather."
    },
    {
      id: 11,
      name: "Paraglide Over Turkey's Blue Lagoon",
      image: Paraglide,
      location: "Turkey",
      price: "₹85,000",
      originalPrice: "₹1,10,000",
      description: "Soar over the stunning Blue Lagoon in Ölüdeniz with a professional paragliding experience.",
      itinerary: [
        "Day 1: Arrival in Fethiye and check-in at a seaside resort.",
        "Day 2: Paragliding adventure over the Blue Lagoon.",
        "Day 3: Boat tour to hidden beaches and islands.",
        "Day 4: Relaxation and departure."
      ],
      inclusions: [
        "Round-trip airfare",
        "3-night beach resort stay",
        "Paragliding session",
        "Boat tour",
        "Daily breakfast"
      ],
      exclusions: ["Lunch & dinner", "Personal expenses", "Paragliding insurance"],
      travelTips: "Wear comfortable sportswear and follow instructor guidelines."
    },
    {
      id: 12,
      name: "Puerto Iguazú Waterfalls Tour",
      image: Puerto,
      location: "Argentina",
      price: "₹70,000",
      originalPrice: "₹90,000",
      description: "Marvel at the spectacular Iguazú Falls on the Argentina-Brazil border.",
      itinerary: [
        "Day 1: Arrive in Puerto Iguazú and explore the town.",
        "Day 2: Guided tour of Iguazú National Park.",
        "Day 3: Boat ride under the waterfalls.",
        "Day 4: Relax and departure."
      ],
      inclusions: [
        "Round-trip airfare",
        "3-night jungle lodge stay",
        "Iguazú Falls tour",
        "Boat ride",
        "Daily breakfast"
      ],
      exclusions: ["Lunch & dinner", "Park entry fees", "Personal expenses"],
      travelTips: "Wear waterproof clothing for the boat ride."
    },
    {
      id: 13,
      name: "Sandboarding in the Sahara",
      image: Sahara,
      location: "Morocco",
      price: "₹88,000",
      originalPrice: "₹1,10,000",
      description: "Experience the thrill of sandboarding down the dunes of the Sahara Desert.",
      itinerary: [
        "Day 1: Arrival in Marrakech and explore the souks.",
        "Day 2: Drive to Merzouga and start the desert adventure.",
        "Day 3: Sandboarding and camel trekking.",
        "Day 4: Return to Marrakech and departure."
      ],
      inclusions: [
        "Round-trip airfare",
        "3-night desert camp stay",
        "Sandboarding gear",
        "Camel ride",
        "Breakfast & dinner"
      ],
      exclusions: ["Lunch", "Personal expenses", "Travel insurance"],
      travelTips: "Wear sunglasses and bring a scarf to protect from sand."
    },
    {
      id: 14,
      name: "Sleep Under the Northern Lights",
      image: Light,
      location: "Norway",
      price: "₹1,80,000",
      originalPrice: "₹2,10,000",
      description: "Witness the magical Northern Lights from a glass igloo.",
      itinerary: [
        "Day 1: Arrive in Tromsø and explore the Arctic city.",
        "Day 2: Northern Lights viewing tour.",
        "Day 3: Husky sledding and snowmobiling.",
        "Day 4: Relax and departure."
      ],
      inclusions: [
        "Round-trip airfare",
        "3-night glass igloo stay",
        "Northern Lights tour",
        "Snow activities",
        "Daily breakfast"
      ],
      exclusions: ["Lunch & dinner", "Thermal clothing rental", "Personal expenses"],
      travelTips: "Check the aurora forecast for the best viewing experience."
    }
  ];
  const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const selectedPackage = packages.find((pkg) => pkg.id === parseInt(id));
  
    if (!selectedPackage) {
      return <h2>Package not found!</h2>;
    }
  
   
    return (
      <div className="product-detail-container">
        <Navbar />
        <div id="product-name">
          <h1>{selectedPackage.name}</h1>
          <p className="product-location">{selectedPackage.location}</p>
        </div>
  
        <div className="product-info">
          <div className="product-image-container">
            <img src={selectedPackage.image} alt={selectedPackage.name} className="product-main-image" />
          </div>
  
          <div className="product-details">
            <h2>{selectedPackage.name}</h2>
            <p className="product-description">{selectedPackage.description}</p>
            <div className="price-section">
              <span className="original-price">{selectedPackage.originalPrice}</span>
              <span className="discount-price">{selectedPackage.price}</span>
            </div>
  
            {/* Wishlist Button */}
            <button className="wishlist-btn" >
              { <FaHeart className="wishlist-active" />}
            </button>
  
            {/* Book Now Button */}
            <button className="book-now-btn" onClick={() => navigate("/booking")}>Book Now</button>
          </div>
        </div>
  
        <div className="itinerary-section">
          <h2>Itinerary</h2>
          <ul>
            {selectedPackage.itinerary.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  };
  
  export default ProductDetail;
