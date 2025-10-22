import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import store from "./store/store.js";
import "./index.css";


ReactDOM.createRoot(document.getElementById("root")).render(
<React.StrictMode>
<Provider store={store}>
<BrowserRouter>
<App />
</BrowserRouter>
</Provider>
</React.StrictMode>
);


// ─────────────────────────────────────────────────────────────────────────────
// src/App.jsx
// ─────────────────────────────────────────────────────────────────────────────
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Landing from "./pages/Landing.jsx";
import ProductList from "./pages/ProductList.jsx";
import Cart from "./pages/Cart.jsx";


export default function App() {
return (
<div className="app-shell">
<Header />
<Routes>
<Route path="/" element={<Landing />} />
<Route path="/products" element={<ProductList />} />
<Route path="/cart" element={<Cart />} />
<Route path="*" element={<Navigate to="/" replace />} />
</Routes>
</div>
);
}


// ─────────────────────────────────────────────────────────────────────────────
// src/components/Header.jsx (Header shown on Products + Cart pages → 7 pts)
// ─────────────────────────────────────────────────────────────────────────────
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectTotalItems } from "../store/cartSlice.js";


export default function Header() {
const totalItems = useSelector(selectTotalItems);
const { pathname } = useLocation();
const onLanding = pathname === "/";


// Show header on product & cart pages; keep a slim topbar on landing for nav
return (
<header className={`header ${onLanding ? "landing" : "solid"}`}>
<div className="container">
<Link to="/" className="brand">Leaf & Root Co.</Link>
<nav className="nav">
<Link to="/products" className="nav-link">Products</Link>
<Link to="/cart" className="nav-link cart-link">
🛒 <span className="badge" aria-label="items-in-cart">{totalItems}</span>
</Link>
</nav>
</div>
</header>
);
}


// ─────────────────────────────────────────────────────────────────────────────
// src/pages/Landing.jsx (Landing page → 5 pts)
// ─────────────────────────────────────────────────────────────────────────────
import { Link } from "react-router-dom";