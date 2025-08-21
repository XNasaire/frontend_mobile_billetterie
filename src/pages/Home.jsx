import React, { useState } from "react";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [trendingEvents, setTrendingEvents] = useState([
    { id: 1, title: "Concert Live", date: "25 Août 2025", price: "25€", image: "https://via.placeholder.com/300x180" },
    { id: 2, title: "Festival Urbain", date: "2 Sept 2025", price: "40€", image: "https://via.placeholder.com/300x180" },
    { id: 3, title: "Soirée VIP", date: "10 Sept 2025", price: "60€", image: "https://via.placeholder.com/300x180" },
  ]);

  return (
    <div style={styles.container}>
      <style>
        {`
          body { margin: 0; font-family: 'Segoe UI', sans-serif; background: #f0e6f3; color: #333; }
          .header { position: sticky; top: 0; background: white; display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; box-shadow: 0 2px 8px rgba(0,0,0,0.05); z-index: 100; }
          .header nav { display: flex; align-items: center; }
          .header nav a { margin: 0 10px; text-decoration: none; color: #555; font-weight: 500; }
          .header nav a:hover { color: #6a0dad; }
          .guest-btn { margin-left: 10px; padding: 8px 14px; background: #6a0dad; color: white; border: none; border-radius: 8px; cursor: pointer; transition: 0.3s; }
          .guest-btn:hover { background: #520a9e; }
          .hero { background: linear-gradient(135deg, #7a28c5, #9d4edd); color: white; padding: 80px 20px; text-align: center; }
          .hero h1 { font-size: 2.5rem; margin-bottom: 10px; }
          .hero p { font-size: 1.1rem; margin-bottom: 20px; }
          .search-bar { display: flex; justify-content: center; gap: 10px; }
          .search-bar input { padding: 10px 14px; border-radius: 8px; border: none; width: 250px; }
          .search-btn { background: white; color: #6a0dad; padding: 10px 16px; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; }
          .search-btn:hover { background: #f3e6ff; }
          .section { padding: 50px 20px; max-width: 1200px; margin: auto; }
          h2 { font-size: 1.8rem; margin-bottom: 20px; color: #4a007d; }
          .events-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
          .event-card { background: white; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); overflow: hidden; transition: transform 0.2s; }
          .event-card:hover { transform: translateY(-5px); }
          .event-card img { width: 100%; height: 160px; object-fit: cover; }
          .event-card h3 { margin: 10px; font-size: 1.2rem; }
          .event-card p { margin: 0 10px; color: #666; font-size: 0.9rem; }
          .price { margin: 10px; font-weight: bold; color: #6a0dad; }
          .buy-btn { margin: 10px; background: #6a0dad; color: white; padding: 8px 12px; border: none; border-radius: 8px; cursor: pointer; }
          .buy-btn:hover { background: #520a9e; }
          .see-more { margin: 30px auto; display: block; background: transparent; border: 1px solid #6a0dad; color: #6a0dad; padding: 10px 20px; border-radius: 8px; cursor: pointer; }
          .see-more:hover { background: #f3e6ff; }
          .filters { display: flex; flex-wrap: wrap; gap: 10px; }
          .filters input, .filters select, .filters button { padding: 10px; border-radius: 8px; border: 1px solid #ddd; }
          .filter-btn { background: #6a0dad; color: white; border: none; cursor: pointer; }
          .categories-grid { display: flex; flex-wrap: wrap; gap: 15px; justify-content: center; }
          .category-card { background: #f3e6ff; color: #4a007d; padding: 15px 25px; border-radius: 12px; font-weight: 500; cursor: pointer; }
          .footer { background: #1a1a1a; color: #bbb; padding: 30px; text-align: center; }
          .footer a { color: #bbb; margin: 0 10px; text-decoration: none; }
          .footer a:hover { color: white; }
        `}
      </style>

      {/* HEADER */}
      <header className="header">
        <div className="logo" style={{ fontWeight: "bold", fontSize: "1.5rem", color: "#6a0dad" }}>Evenia</div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <nav>
            <a href="/">Accueil</a>
            <a href="/organizers">Organisateurs</a>
            <a href="/auth">Connexion</a>
          </nav>
          <button className="guest-btn" onClick={() => window.location.href = "/guest-checkout"}>Acheter en tant qu’invité</button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <h1>Réservez vos événements facilement</h1>
        <p>Trouvez et achetez vos billets en quelques clics</p>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Rechercher un événement..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="search-btn">Rechercher</button>
        </div>
      </section>

      {/* TENDANCES */}
      <section className="section">
        <h2>Événements Tendance</h2>
        <div className="events-grid">
          {trendingEvents.map((event) => (
            <div key={event.id} className="event-card">
              <img src={event.image} alt={event.title} />
              <h3>{event.title}</h3>
              <p>{event.date}</p>
              <div className="price">{event.price}</div>
              <button className="buy-btn">Acheter</button>
            </div>
          ))}
        </div>
        <button className="see-more">Voir plus</button>
      </section>

      {/* RECHERCHE AVANCÉE */}
      <section className="section">
        <h2>Recherche Avancée</h2>
        <div className="filters">
          <input type="text" placeholder="Ville ou pays" />
          <input type="date" />
          <select>
            <option>Catégorie</option>
            <option>Concert</option>
            <option>Festival</option>
            <option>Conférence</option>
          </select>
          <button className="filter-btn">Filtrer</button>
        </div>
      </section>

      {/* CATÉGORIES POPULAIRES */}
      <section className="section">
        <h2>Catégories Populaires</h2>
        <div className="categories-grid">
          <div className="category-card">Concerts</div>
          <div className="category-card">Festivals</div>
          <div className="category-card">Sport</div>
          <div className="category-card">Conférences</div>
        </div>
      </section>

      {/* ÉVÉNEMENTS EN LIGNE */}
      <section className="section">
        <h2>Événements en Ligne</h2>
        <div className="events-grid">
          <div className="event-card">
            <img src="https://via.placeholder.com/300x180" alt="Webinar" />
            <h3>Webinar Business</h3>
            <p>15 Sept 2025</p>
            <div className="price">Gratuit</div>
            <button className="buy-btn">S'inscrire</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 Evenia. Tous droits réservés.</p>
        <div>
          <a href="/terms">Conditions</a>
          <a href="/privacy">Confidentialité</a>
          <a href="/contact">Contact</a>
        </div>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "'Segoe UI', sans-serif",
  },
};

export default Home;