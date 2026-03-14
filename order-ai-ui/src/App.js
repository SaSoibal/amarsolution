import { Link, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import ExtractOrder from "./pages/ExtractOrder";
import OrdersList from "./pages/OrdersList";

function App() {
  return (
    <Router>
      <div className="container py-4">
        <header className="mb-4">
          <h1 className="h3">AI Based Order System</h1>
        </header>

        {/* Navigation */}
        <nav className="mb-4">
          <ul className="nav nav-pills">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Extract Order
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/orders">
                Orders List
              </Link>
            </li>
          </ul>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<ExtractOrder />} />
          <Route path="/orders" element={<OrdersList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;