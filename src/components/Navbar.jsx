// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, setUser } = useContext(UserContext);

  const handleLogout = () => {
    setUser(null); // clear user from context
    localStorage.removeItem("user"); // clear user from localStorage
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">🎮 Gaming Club</div>
      <ul className="navbar-links">
        <li>
          {user ? <Link to="/profile">Hi, {user.name}</Link> : <Link to="/profile">Profile</Link>}
        </li>
        {!user ? (
          <li><Link to="/">Login</Link></li>
        ) : (
          <li><button className="logout-btn" onClick={handleLogout}>Logout</button></li>
        )}
      </ul>
    </nav>
  );
}
