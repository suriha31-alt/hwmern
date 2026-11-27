import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Sidebar from "./components/Sidebar";
import Profile from "./components/Profile";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Profile />
        <Skills />
        <Education />
        <Achievements />
        <Footer />
      </main>
    </div>
  );
}

export default App;
