import { useEffect, useState } from "react";
import axios from "axios";
import './Login.css';
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
function Login() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  // const [user, setUser] = useState(null);
  const { setUser } = useContext(UserContext);
  
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(`http://localhost:8080/api/members/${phoneNumber}`);
      if (response.data.password === password) {
        setUser(response.data);
        navigate("/home", { state: { user: response.data } });
        
      } else {
        setError("Invalid password.");
      }
    } catch (err) {
      setError("User not found or error occurred.");
      setUser(null);
    }
  }
  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Phone Number"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      <div>{error}</div>
    </div>
  );
}

export default Login;
