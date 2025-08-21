import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Organizer from "./pages/Organizer";
import GuestCheckout from "./pages/GuestCheckout";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/organizer" element={<Organizer />} />
        <Route path="/guest-checkout" element={<GuestCheckout />} />
      </Routes>
    </Router>
  );
}

export default App;