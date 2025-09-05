import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useSelector } from "react-redux";

// Pagine
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import Carrello from "./pages/Carrello";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.user);

  return (
    <Router>
      <nav className="navbar">
        <h2 className="brand">BarBooks</h2>
        <ul className="nav-menu">
          <li><Link to="/" className="nav-link">Home</Link></li>
          <li><Link to="/catalogo" className="nav-link">Catalogo</Link></li>
          <li><Link to="/carrello" className="nav-link">Carrello ({cartItems.length})</Link></li>
          <li>
            <Link to="/login" className="nav-link">
              {user.isLoggedIn ? "Profilo" : "Login"}
            </Link>
          </li>
          <li><Link to="/dashboard" className="nav-link">Dashboard</Link></li>
        </ul>
      </nav>

      <div className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/carrello" element={<Carrello />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
