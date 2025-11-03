import React, { useRef } from "react";
import "./adventureSlider.css";  

const adventureImages = [
  { title: "Scuba Diving in the Great Barrier Reef (Australia)", image: "/images/images.jpeg" },
  { title: "Trekking to Everest Base Camp (Nepal)", image: "/images/nepal.jpeg" },
  { title: "Safari in Serengeti National Park (Tanzania)", image: "/images/tanzania.jpeg" },
  { title: "Whitewater Rafting in the Grand Canyon (USA)", image: "/images/USA.jpeg" },
  { title: "Skydiving Over Dubai ", image: "/images/dubai.jpeg" },
  { title: "Exploring the Amazon Rainforest (Brazil)", image: "/images/amazon.jpg" },
];

const AdventureSlider = () => {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollLeft -= 300; 
  };

  const scrollRight = () => {
    sliderRef.current.scrollLeft += 300; 
  };

  return (
    <div className="slider-container">
      <button className="arrow left-arrow" onClick={scrollLeft}>&#10094;</button>

      <div className="image-slider" ref={sliderRef}>
        {adventureImages.map((adventure, index) => (
          <div key={index} className="image-slide">
            <img src={adventure.image} alt={adventure.title} className="slider-image" />
            <h3>{adventure.title}</h3>
          </div>
        ))}
      </div>

      <button className="arrow right-arrow" onClick={scrollRight}>&#10095;</button>
    </div>
  );
};

export default AdventureSlider;
