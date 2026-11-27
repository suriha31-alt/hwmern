import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel";
import Destinations from "./components/Destinations";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div id="home">
        <Navbar />
      </div>

      <Carousel />

      <div id="destinations">
        <Destinations />
      </div>

      <Footer />
    </>
  );
}

export default App;
