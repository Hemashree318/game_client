// src/pages/Home.jsx
import Navbar from "../components/Navbar";
import "./Home.css";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { Link } from "react-router-dom";

export default function Home() {
  const { user } = useContext(UserContext);

  return (
    <>
      <Navbar />
      <div className="home-container">
        <div className="home-hero">
          <h1>Welcome to Gaming Club 🎮</h1>
          {user && <h2>Hello, {user.name}!</h2>}
          <p>Play. Recharge. Compete. All in one place.</p>
          <div className="home-buttons">
            <Link to="/games" className="btn">Explore Games</Link>
            <Link to="/recharge" className="btn">Recharge Wallet</Link>
          </div>
        </div>
      </div>
    </>
  );
}
