import { Link } from "react-router-dom";

const features = [
  { icon: "🎬", title: "Discover", text: "Browse a catalogue of movies across different genres." },
  { icon: "🔍", title: "Search & Filter", text: "Search by title, filter by category and sort by year or name." },
  { icon: "❤️", title: "Favorites", text: "Save the movies you love. They stay saved in your browser." },
];

const team = [
  { name: "Youssef Hany", img: "./youssef-hany.webp" },
  { name: "Omar Roshdy", img: "./omar-roshdy.webp" },
];

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">WELCOME TO YORO</p>
          <h1>Discover Movies<br />You Will Love</h1>
          <p className="hero-text">Explore a world of movies, discover new stories, and save your favorite films in one place.</p>
          <div className="hero-buttons">
            <Link to="/movies" className="primary-btn">Explore Movies</Link>
            <Link to="/favorites" className="secondary-btn">My Favorites</Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-circle"><span>🎬</span></div>
        </div>
      </section>
      <section className="features">
        <h2>Why YORO?</h2>
        <div className="feature-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <span aria-hidden="true">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="team-section">
        <div className="section-title">
          <p className="hero-label">THE CREATORS</p>
          <h2>Meet Our Team</h2>
          <p>YORO Movies was created by two passionate developers who love movies and technology.</p>
        </div>
        <div className="team-grid">
          {team.map((m) => (
            <div className="team-card" key={m.name}>
              <div className="team-image"><img src={m.img} alt={m.name} loading="lazy" /></div>
              <h3>{m.name}</h3>
              <p>Frontend Developer</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
