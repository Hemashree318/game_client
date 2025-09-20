import { useEffect, useState } from "react";
import { getGames, createGame, registerMemberForGame, getMembers } from "../api/api";
import "./Game.css"; 

export default function Game() {
  const [games, setGames] = useState([]);
  const [members, setMembers] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");

  useEffect(() => {
    getGames().then(res => setGames(res.data));
    getMembers().then(res => setMembers(res.data));
  }, []);

  const handleCreate = () => {
    createGame({ name, price, description })
      .then(res => setGames([...games, res.data]))
      .catch(err => alert("Error: " + err.response?.data || err.message));
  };

  const handleRegister = (gameId, memberId) => {
    registerMemberForGame(gameId, memberId)
      .then(res => alert(res.data))
      .catch(err => alert("Error: " + err.response?.data || err.message));
  };

  return (
    <div className="game-container">
      <h1 className="game-heading">Games</h1>

      <ul className="game-list">
        {games.map((g) => (
          <li key={g.id} className="game-card">
            <h2>{g.name}</h2>
            <p>Fee: ${g.price}</p>
            <p>{g.description}</p>
            <button
              className="register-btn"
              onClick={() => handleRegister(g.id, members[0]?.id)}
              disabled={!members.length}
            >
              Register First Member
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
