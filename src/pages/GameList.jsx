// src/pages/GamesList.jsx
import React, { useEffect, useState } from "react";

function GamesList() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Adjust to match your backend endpoint
    fetch("http://localhost:8080/api/games")
      .then((res) => res.json())
      .then((data) => {
        setGames(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching games:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="loading">Loading games...</p>;
  }

  return (
    <div className="container">
      <h1 className="heading">🎮 Gaming Club – All Games</h1>
      <div className="grid">
        {games.map((game) => (
          <div key={game.id} className="card">
            <h2 className="title">{game.title}</h2>
            <p><span className="label">Description:</span> {game.description}</p>
            <p><span className="label">Price:</span> {game.price}</p>
            <p><span className="label">Members:</span> {game.members}</p>
          </div>
        ))}
      </div>

      {/* Inline CSS inside component */}
      <style>{`
        .container {
          min-height: 100vh;
          background: #f4f4f9;
          padding: 30px;
          font-family: Arial, sans-serif;
        }
        .heading {
          text-align: center;
          color: #5a2d82;
          margin-bottom: 40px;
          font-size: 2rem;
        }
        .loading {
          text-align: center;
          margin-top: 50px;
          font-size: 1.2rem;
          color: #444;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }
        .card {
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 16px rgba(0,0,0,0.2);
        }
        .title {
          font-size: 1.3rem;
          margin-bottom: 10px;
          color: #333;
        }
        .label {
          font-weight: bold;
          color: #444;
        }
        p {
          margin: 6px 0;
          color: #555;
        }
      `}</style>
    </div>
  );
}

export default GamesList;
