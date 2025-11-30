import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="app">
      <Navbar />
      <header className="app-header">
        <h1>Welcome to CarZone 🚗</h1>
        <p>Discover amazing cars from all brands in one place.</p>
      </header>

      <section className="car-cards">
        <div className="card">
          <img src="https://cdn.pixabay.com/photo/2012/05/29/00/43/car-49278_1280.jpg" alt="Car 1"/>
          <h3>Sporty Sedan</h3>
          <p>Fast, sleek, and modern – perfect for city rides.</p>
        </div>
        <div className="card">
          <img src="https://cdn.pixabay.com/photo/2016/05/18/10/52/buick-1400243_1280.jpg" alt="Car 2"/>
          <h3>Luxury SUV</h3>
          <p>Comfortable, spacious, and packed with premium features.</p>
        </div>
        <div className="card">
          <img src="https://cdn.pixabay.com/photo/2019/08/11/21/23/vintage-4399957_1280.jpg" alt="Car 3"/>
          <h3>Electric Hatchback</h3>
          <p>Eco-friendly, efficient, and perfect for city commuting.</p>
        </div>
      </section>
    </div>
  );
}

export default App;
