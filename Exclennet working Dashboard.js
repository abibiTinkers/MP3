// src/pages/Dashboard.js
import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";

import Footer from "../components/Footer";
import "./Dashboard.css"; // keep if you have additional custom CSS
import Header from "../components/Header";
const API_BASE = "http://localhost:5000"; // adjust if backend runs on another port

// Inject CSS once
const injectDashboardCSS = () => {
  if (document.getElementById("rf-dashboard-css")) return;
  const css = `z
    /* Dashboard component CSS (injected) */
    .rf-container { max-width:1100px; margin:30px auto; padding:18px; font-family: 'Poppins', sans-serif; color:#222; }
    .rf-top { display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:18px; }
    .rf-hero { display:flex; align-items:center; gap:16px; }
    .rf-welcome { font-size:20px; margin:0; }
    .rf-sub { color:#666; margin:0; font-size:13px; }
    .rf-profile-btn { background:transparent; border:none; cursor:pointer; font-size:18px; padding:8px; border-radius:8px; }
    .rf-search { margin-top:12px; display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
    .rf-search input { padding:9px 10px; border-radius:8px; border:1px solid #ddd; min-width:140px; }
    .rf-button { background:#ff6b6b; color:white; border:none; padding:9px 12px; border-radius:8px; cursor:pointer; }
    .rf-grid { display:grid; grid-template-columns: 1fr; gap:18px; }
    @media(min-width:900px){ .rf-grid { grid-template-columns: 2fr 360px; } }
    .rf-left { display:flex; flex-direction:column; gap:18px; }
    .rf-trending { display:flex; gap:12px; overflow-x:auto; padding-bottom:6px; }
    .rf-trend-card { flex:0 0 300px; display:flex; gap:12px; background:white; padding:12px; border-radius:12px; box-shadow:0 6px 18px rgba(0,0,0,0.06); align-items:flex-start; min-height:120px; cursor:pointer; }
    .rf-trend-card img { width:120px; height:90px; object-fit:cover; border-radius:8px; }
    .rf-card { display:flex; gap:12px; background:white; padding:12px; border-radius:12px; box-shadow:0 6px 18px rgba(0,0,0,0.05); align-items:flex-start; transition:transform .18s ease, box-shadow .18s ease; position:relative; overflow:hidden; }
    .rf-card:hover { transform:translateY(-6px); box-shadow:0 12px 30px rgba(0,0,0,0.09); }
    .rf-card-left { width:180px; min-width:180px; height:120px; border-radius:8px; overflow:hidden; }
    .rf-card-left img { width:100%; height:100%; object-fit:cover; display:block; }
    .rf-card-right { flex:1; }
    .rf-card-title { font-size:16px; margin:0 0 6px 0; }
    .rf-card-history { font-size:13px; color:#555; margin:0 0 8px 0; }
    .rf-card-meta { font-size:12px; color:#777; margin-bottom:8px; }
    .rf-heart { position:absolute; right:12px; top:12px; font-size:20px; cursor:pointer; background:rgba(255,255,255,0.8); padding:6px; border-radius:999px; border:1px solid rgba(0,0,0,0.05); }
    .rf-profile-panel { position:fixed; right:18px; top:70px; width:300px; background:white; padding:14px; border-radius:12px; box-shadow:0 10px 30px rgba(0,0,0,0.12); z-index:50; }
    .rf-profile-panel input { width:100%; padding:8px; margin-bottom:8px; border-radius:8px; border:1px solid #eee; }
    .rf-footer { margin-top:18px; text-align:center; color:#888; font-size:13px; }

    .rf-card::before { content: ""; position:absolute; left:-120%; top:0; height:100%; width:120%; background: linear-gradient(90deg, rgba(255,107,107,0.06), rgba(255,107,107,0.12), rgba(255,107,107,0.06)); transform: skewX(-20deg); transition: left .6s ease; pointer-events:none; }
    .rf-card:hover::before { left: -10%; }

    .rf-pill { display:inline-block; font-size:12px; padding:6px 8px; border-radius:999px; margin-right:8px; background:#fff3f3; color:#ff6b6b; border:1px solid #ffd7d7; }
  `;
  const style = document.createElement("style");
  style.id = "rf-dashboard-css";
  style.innerHTML = css;
  document.head.appendChild(style);
};

const Dashboard = () => {
  const [recipes, setRecipes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/recipes")
      .then((res) => res.json())
      .then((data) => setRecipes(data))
      .catch((err) => console.error("Error loading recipes:", err));
  }, []);

  return (
    <div className="dashboard">
      {/* ----- HEADER SECTION ----- */}
      <header className="dashboard-header">
        <div className="logo" onClick={() => navigate("/")}>
          🍴 <span>Recipe Finder</span>
        </div>
        <div className="nav-actions">
          <button className="rf-button" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="rf-button signup-btn" onClick={() => navigate("/signup")}>
            Sign Up
          </button>
        </div>
      </header>

      {/* ----- MAIN CONTENT ----- */}
      <main className="dashboard-main">
        <h2 className="dashboard-title">Discover Delicious Recipes</h2>
        <div className="recipe-list">
          {recipes.length > 0 ? (
            recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))
          ) : (
            <p className="no-recipes">No recipes available yet.</p>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};




// Local user hook
function useLocalUser() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("rf_user") || "null"); } catch { return null; }
  });
  const save = (u) => { localStorage.setItem("rf_user", JSON.stringify(u)); setUser(u); };
  const logout = () => { localStorage.removeItem("rf_user"); setUser(null); };
  return { user, save, logout };
}

export default function DashboardPage() {
  injectDashboardCSS();
  const { user, save, logout } = useLocalUser();

  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [filterCuisine, setFilterCuisine] = useState("");
  const [filterSlot, setFilterSlot] = useState("");
  const [filterDiet, setFilterDiet] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [editing, setEditing] = useState(null);

  const wishlistKey = useMemo(() => (user ? `rf_wishlist_${user.id}` : `rf_wishlist_guest`), [user]);
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem(wishlistKey) || "[]"); } catch { return []; }
  });

  useEffect(() => {
    setWishlist(() => { try { return JSON.parse(localStorage.getItem(wishlistKey) || "[]"); } catch { return []; } });
  }, [wishlistKey]);

  useEffect(() => {
    axios.get(`${API_BASE}/recipes`)
      .then(res => setRecipes(res.data || []))
      .catch(err => { console.error("Could not fetch recipes:", err); setRecipes([]); });
  }, []);

  const trending = useMemo(() => {
    const withViews = recipes.slice().sort((a, b) => (b.view_count || 0) - (a.view_count || 0));
    return withViews.slice(0, 3);
  }, [recipes]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return recipes.filter(r => {
      if (q) {
        const hay = `${r.title || r.name || ""} ${r.ingredients || ""} ${r.category || ""} ${r.cuisine_type || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filterCuisine && (r.cuisine_type || "").toLowerCase() !== filterCuisine.toLowerCase()) return false;
      if (filterSlot && (r.time_slot || "").toLowerCase() !== filterSlot.toLowerCase()) return false;
      if (filterDiet && (r.dietary_restrictions || "").toLowerCase() !== filterDiet.toLowerCase()) return false;
      return true;
    }).sort(() => Math.random() - 0.5);
  }, [recipes, search, filterCuisine, filterSlot, filterDiet]);

  const toggleWishlist = (recipeId) => {
    const current = new Set(wishlist);
    if (current.has(recipeId)) current.delete(recipeId); else current.add(recipeId);
    const arr = Array.from(current);
    localStorage.setItem(wishlistKey, JSON.stringify(arr));
    setWishlist(arr);
  };

  const isInWishlist = (recipeId) => wishlist.includes(recipeId);

  const startEdit = () => setEditing(user ? { ...user } : { id: Date.now(), name: "", email: "", purpose: "", is_admin: false });
  const saveProfile = () => { save(editing); setShowProfile(false); };

  const splitIngredients = (ing) => {
    if (!ing) return [];
    if (Array.isArray(ing)) return ing;
    return String(ing).split(",").map(s => s.trim()).filter(Boolean);
  };

  return (
    <div className="rf-container">
      {/* Top Header */}
      <div className="rf-top">
        <div className="rf-hero">
          <div>
            <h3 className="rf-welcome">            Savor the flavor with Recipe Finder 🍽️</h3>
            <p className="rf-sub">Curated recipes based on your wishlist — save more to personalize recommendations.</p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="rf-button" onClick={() => { window.location.href = "/add-recipe"; }}>Upload Recipe</button>
          <button className="rf-profile-btn" onClick={() => setShowProfile(v => !v)} title="Profile">
            {user ? `👤 ${user.name}` : "👤 Guest"}
          </button>
          {user ? <button style={{ marginLeft: 6 }} onClick={() => { logout(); alert("Logged out"); }} className="rf-button">Logout</button> : null}
        </div>
      </div>

      {/* Search & Filters */}
      <div className="rf-search">
        <input placeholder="Search by name, ingredient, category..." value={search} onChange={e => setSearch(e.target.value)} />
        <input placeholder="Cuisine (e.g. Italian)" value={filterCuisine} onChange={e => setFilterCuisine(e.target.value)} />
        <input placeholder="Meal slot (breakfast/lunch/dinner)" value={filterSlot} onChange={e => setFilterSlot(e.target.value)} />
        <input placeholder="Dietary restriction (gluten/peanut)" value={filterDiet} onChange={e => setFilterDiet(e.target.value)} />
        <button className="rf-button" onClick={() => { setSearch(""); setFilterCuisine(""); setFilterSlot(""); setFilterDiet(""); }}>Clear</button>
      </div>

      {/* Main Grid */}
      <div className="rf-grid" style={{ marginTop: 18 }}>
        <div className="rf-left">
          <h4 style={{ margin: "6px 0" }}>🔥 Trending Recipes</h4>
          <div className="rf-trending">
            {trending.length === 0 ? <div style={{ color: "#666" }}>No trending recipes yet.</div> :
              trending.map(r => (
                <div className="rf-trend-card" key={r.id || r._id} onClick={() => window.location.href = `/recipe/${r.id || r._id}`}>
                  <div style={{ flex: 1 }}>
                    <img src={r.image_path || r.image || "https://via.placeholder.com/300x200"} alt={r.title || r.name} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: 0 }}>{r.title || r.name}</h4>
                    <p style={{ margin: "6px 0", fontSize: 13, color: "#666" }}>{(r.history && r.history.slice(0, 80)) || ""}</p>
                    <div style={{ marginTop: 6 }}>
                      <span className="rf-pill">{r.cuisine_type || "—"}</span>
                      <span className="rf-pill">{r.time_slot || "—"}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>

          <h4 style={{ marginTop: 12 }}>All Recipes</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {filtered.length === 0 ? <div style={{ color: "#666" }}>No recipes found for your filters/search.</div> :
              filtered.map(r => (
                <div className="rf-card" key={r.id || r._id}>
                  <div className="rf-card-left">
                    <img src={r.image_path || r.image || "https://via.placeholder.com/400x300"} alt={r.title || r.name} />
                  </div>
                  <div className="rf-card-right">
                    <h3 className="rf-card-title">{r.title || r.name}</h3>
                    <p className="rf-card-history">{r.history || ""}</p>
                    <div className="rf-card-meta">
                      <strong>Ingredients:</strong> {splitIngredients(r.ingredients).slice(0,5).join(", ")}
                      <br/>
                      <strong>Cuisine:</strong> {r.cuisine_type || "—"} • <strong>Slot:</strong> {r.time_slot || "—"}
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="rf-button" onClick={() => window.location.href = `/recipe/${r.id || r._id}`}>Open Recipe</button>
                      <button className="rf-button" onClick={() => { toggleWishlist(r.id || r._id); }}>
                        {isInWishlist(r.id || r._id) ? "❤️ Saved" : "🤍 Save"}
                      </button>
                    </div>
                  </div>
                  <div className="rf-heart" onClick={() => toggleWishlist(r.id || r._id)} aria-hidden>
                    {isInWishlist(r.id || r._id) ? "💖" : "🤍"}
                  </div>
                </div>
              ))}
          </div>

          <div className="rf-footer">Fun Tip: Try adding something new to your wishlist — your feed will get smarter! 🎯</div>
        </div>

        {/* Sidebar */}
        <aside style={{ paddingLeft: 12 }}>
          <div style={{ position: "sticky", top: 20 }}>
            <div className="card" style={{ marginBottom: 12 }}>
              <h4 style={{ marginTop: 0 }}>Profile</h4>
              {user ? (
                <div>
                  <p style={{ margin: "6px 0" }}><strong>{user.name}</strong></p>
                  <p style={{ margin: "6px 0", color:"#666" }}>{user.email}</p>
                  <p style={{ margin: "6px 0", color:"#666" }}>{user.purpose || "—"}</p>
                  <button className="rf-button" onClick={() => { startEdit(); setShowProfile(true); }}>Edit</button>
                </div>
              ) : (
                <div>
                  <p style={{ color:"#666" }}>Browsing as <strong>Guest</strong>. Sign up to save wishlist and view personalized recipes.</p>
                  <button className="rf-button" onClick={() => window.location.href = "/signup"}>Sign up</button>
                </div>
              )}
            </div>

            <div className="card" style={{ marginBottom: 12 }}>
              <h4 style={{ marginTop: 0 }}>Your Wishlist</h4>
              {wishlist.length === 0 ? <p style={{ color:"#666" }}>No saved recipes yet.</p> :
                <ul style={{ paddingLeft: 18, margin: 0 }}>
                  {wishlist.map(id => {
                    const r = recipes.find(x => (x.id || x._id) === id);
                    if (!r) return null;
                    return <li key={id}><a href={`/recipe/${id}`}>{r.title || r.name}</a></li>;
                  })}
                </ul>
              }
            </div>

            <div className="card">
              <h4 style={{ marginTop: 0 }}>Trending Topics</h4>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                <span className="rf-pill">Vegan</span>
                <span className="rf-pill">30-min Meals</span>
                <span className="rf-pill">Gluten-free</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Profile Panel */}
      {showProfile && (
        <div className="rf-profile-panel" role="dialog" aria-modal>
          {!editing && (
            <div>
              <h4>Profile</h4>
              <p><strong>{user ? user.name : "Guest"}</strong></p>
              <p style={{ color:"#666" }}>{user ? user.email : "Not signed in"}</p>
              <div style={{ display:"flex", gap:8, marginTop:10 }}>
                <button className="rf-button" onClick={() => { startEdit(); }}>Edit</button>
                {user ? <button className="rf-button" onClick={() => { logout(); setShowProfile(false); }}>Logout</button> :
                  <button className="rf-button" onClick={() => { window.location.href = "/signup"; }}>Sign up</button>}
                <button style={{ marginLeft: "auto" }} onClick={() => setShowProfile(false)}>Close</button>
              </div>
            </div>
          )}
          {editing && (
            <div>
              <h4>Edit Profile</h4>
              <input placeholder="Name" value={editing.name || ""} onChange={e => setEditing({...editing, name: e.target.value})} />
              <input placeholder="Email" value={editing.email || ""} onChange={e => setEditing({...editing, email: e.target.value})} />
              <input placeholder="Purpose" value={editing.purpose || ""} onChange={e => setEditing({...editing, purpose: e.target.value})} />
              <div style={{ display:"flex", gap:8 }}>
                <button className="rf-button" onClick={() => saveProfile()}>Save</button>
                <button onClick={() => setEditing(null)}>Cancel</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

