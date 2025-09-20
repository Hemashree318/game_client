import { useEffect, useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import Navbar from "../components/Navbar";
import axios from "axios";

// Dummy rechargeMember function, replace with your actual API call if needed
const rechargeMember = async ({ memberId, amount }) => {
  return axios.post("http://localhost:8080/api/recharges", { memberId, amount });
};

export default function Recharge() {
  const [recharges, setRecharges] = useState([]);
  const [members, setMembers] = useState([]);
  const [amount, setAmount] = useState(0);
  const [selectedMember, setSelectedMember] = useState("");
  const { user } = useContext(UserContext);

  useEffect(() => {
    console.log("Current user:", user?.id);
  }, [user]);

  useEffect(() => {
    if (user?.id) {
      axios.get(`http://localhost:8080/api/recharges/members/${user.id}`)
        .then(res => {
          setRecharges(res.data);
          console.log("Fetched recharges:", res.data);
        })
        .catch(err => console.error("Error fetching recharges:", err));
    }
  }, [user]);

  // useEffect(() => {
  //   axios.get(`http://localhost:8080/api/members/id/${user?.id}`)  
  //   .then(res => setMembers(res.data))
  //     .catch(err => console.error("Error fetching members:", err));
  // }, []);

  const handleRecharge = () => {
    axios.patch(`http://localhost:8080/api/members/${user?.id}/balance?amount=${amount}`)
      .then(() => {
        alert("Recharge successful!");
        // Optionally refresh user balance or recharges
      })
      .catch(err => {
        console.error("Recharge failed:", err);
        alert("Recharge failed. Please try again.");
      });

  };

  return (
    <>
      <Navbar />
      <div>
        <h1>Recharges</h1>
        {/* Balance Section */}
        <div>
          <h2>Balance</h2>
          {user ? (
            <ul>
              <li>
                User: {user.name || user.id}, Balance: {user.balance ?? 0}
              </li>
            </ul>
          ) : (
            <p>No balance data available.</p>
          )}
        </div>

        <input
          type="number"
          placeholder="Recharge amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button
          onClick={handleRecharge}
          disabled={!user?.id || amount <= 0}
        >
          Recharge
        </button>

        <ul>
          {recharges.map(r => (
            <li key={r.id}>
              Recharge id: {r.id}, Amount: {r.amount}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
