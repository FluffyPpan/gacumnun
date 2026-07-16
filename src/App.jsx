import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import Calculate from "./pages/Calculate";
import FetchApi from "./pages/FetchApi";
import NotFound from "./pages/NotFound";

function App() {
  // ==========================
  // State
  // ==========================
  const [sellingPrice, setSellingPrice] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [result, setResult] = useState("");

  return (
    <BrowserRouter>
      {/* ==========================
            Navbar
      =========================== */}

      <nav className="navbar">

        <h2>Profit/Loss Calculator</h2>

        <div className="menu">

          <Link to="/">Home</Link>

          <Link to="/calculate">Calculate</Link>

          <Link to="/fetchapi">Fetch API</Link>

        </div>

      </nav>

      {/* ==========================
              Routes
      =========================== */}

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/calculate"
          element={
            <Calculate
              sellingPrice={sellingPrice}
              setSellingPrice={setSellingPrice}
              costPrice={costPrice}
              setCostPrice={setCostPrice}
              result={result}
              setResult={setResult}
            />
          }
        />

        <Route path="/fetchapi" element={<FetchApi />} />

        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;