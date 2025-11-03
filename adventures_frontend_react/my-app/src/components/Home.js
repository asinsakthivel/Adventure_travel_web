import React from "react";
import { Link } from "react-router-dom";  
import AdventureSlider from "./AdventureSlider";
import "./home.css";
import Footer from "./Footer";

const Home = () => {
  const backgroundStyle = {
    backgroundImage: `url("/images/background.jpg")`, 
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    width: "100%",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
  };

  return (
    <>
      <div style={backgroundStyle} id="home">
        <div className="container">
          <header className="navbar">
            <div className="logo"><span>Adventure Travelling</span></div>
            <nav>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#adventures">Adventures</a>
              <a href="#footer">Contact</a>
              <Link to="/login?role=user" className="login">Log-in</Link>
            </nav>
          </header>

          <section className="hero">
            <div className="hero-content">
              <h1>Welcome Adventure!</h1>
              <p>Book your spot today and set sail on a local adventure.</p>
              <Link to="/product">
                <button className="view-btn">View Places</button>  {/* Updated Button */}
              </Link>
            </div>
          </section>
        </div>
      </div>

      <section id="about" className="about-section">
        <div className="about-container">
          <h2>About Adventure Travelling</h2>
          <p>
            At <strong>Adventure Travelling</strong>, we believe that life is meant to be explored.
            Whether you're seeking thrilling outdoor adventures, breathtaking landscapes, or cultural experiences, we bring you the best travel destinations and experiences.
          </p>
        </div>
      </section>

      <section id="adventures" className="adventure-section">
        <h2>Explore Adventures</h2>
      </section>

      <AdventureSlider />
      <Footer />
    </>
  );
};

export default Home;
