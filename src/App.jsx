
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Games from './pages/Game';
import Recharges from './pages/Recharge';
import Home from './pages/Home';
import Login from './pages/Login';
import { UserProvider } from './context/UserContext';
function App() {
  return (
    <UserProvider>
    <Router>
      <Routes>
        <Route path="/home" element={<Home/>} />
        <Route path="/" element={<Login />} />
        <Route path="/games" element={<Games />} />
        <Route path="/recharge" element={<Recharges />} />
      </Routes>
    </Router>
    </UserProvider>
  );
}

export default App;