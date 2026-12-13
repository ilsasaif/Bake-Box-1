
import { useState, useEffect } from "react";
import "./AstroWorld.css";

const planets = [
  {
    name: "Mercury",
    type: "Rocky Planet",
    color: "mercury",
    distance: "57.9 million km",
    size: "4,879 km",
    fact: "Mercury is the closest planet to the Sun."
  },
  {
    name: "Venus",
    type: "Rocky Planet",
    color: "venus",
    distance: "108.2 million km",
    size: "12,104 km",
    fact: "Venus is the hottest planet in our solar system."
  },
  {
    name: "Earth",
    type: "Rocky Planet",
    color: "earth",
    distance: "149.6 million km",
    size: "12,742 km",
    fact: "Earth is the only known planet with life."
  },
  {
    name: "Mars",
    type: "Rocky Planet",
    color: "mars",
    distance: "227.9 million km",
    size: "6,779 km",
    fact: "Mars is known as the Red Planet."
  },
  {
    name: "Jupiter",
    type: "Gas Giant",
    color: "jupiter",
    distance: "778.5 million km",
    size: "139,820 km",
    fact: "Jupiter is the largest planet in our solar system."
  },
  {
    name: "Saturn",
    type: "Gas Giant",
    color: "saturn",
    distance: "1.4 billion km",
    size: "116,460 km",
    fact: "Saturn is famous for its beautiful rings."
  },
  {
    name: "Uranus",
    type: "Ice Giant",
    color: "uranus",
    distance: "2.9 billion km",
    size: "50,724 km",
    fact: "Uranus rotates on its side."
  },
  {
    name: "Neptune",
    type: "Ice Giant",
    color: "neptune",
    distance: "4.5 billion km",
    size: "49,244 km",
    fact: "Neptune has extremely strong winds."
  }
];

function AstroWorld() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("astroFavorites")) || [];
    } catch {
      return [];
    }
  });
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    localStorage.setItem("astroFavorites", JSON.stringify(favorites));
  }, [favorites]);

  const filteredPlanets = planets.filter((planet) => {
    const matchesSearch = planet.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFavorite =
      !showFavorites || favorites.includes(planet.name);

    return matchesSearch && matchesFavorite;
  });

  function toggleFavorite(name) {
    setFavorites((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  }

  return (
    <div className="astro-page">
      <header className="astro-header">
        <a href="#home" className="astro-logo">✦ ASTROWORLD</a>

        <nav>
          <a href="#home">Home</a>
          <a href="#planets">Explore</a>
          <a href="#about">About</a>
        </nav>

        <button
          className="favorite-nav"
          onClick={() => {
            setShowFavorites(!showFavorites);
            document.getElementById("planets")?.scrollIntoView({
              behavior: "smooth"
            });
          }}
        >
          ♡ Favorites ({favorites.length})
        </button>
      </header>

      <main>
        <section className="astro-hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">YOUR JOURNEY BEGINS HERE</p>
            <h1>Explore the<br /><span>Universe.</span></h1>
            <p className="hero-description">
              Discover amazing planets, explore distant worlds,
              and learn the secrets of our solar system.
            </p>
            <a href="#planets" className="explore-button">
              Start Exploring ↗
            </a>
          </div>

          <div className="solar-art" aria-label="Illustration of planets">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>
            <div className="sun"></div>
            <div className="planet-art planet-art-one"></div>
            <div className="planet-art planet-art-two"></div>
            <div className="planet-art planet-art-three"></div>
          </div>
        </section>

        <section className="planet-section" id="planets">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE SOLAR SYSTEM</p>
              <h2>{showFavorites ? "Your Favorites" : "Discover Planets"}</h2>
            </div>
            <p>Eight planets. Endless discoveries.</p>
          </div>

          <div className="planet-tools">
            <input
              type="text"
              placeholder="Search a planet..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className={showFavorites ? "filter-active" : ""}
              onClick={() => setShowFavorites(!showFavorites)}
            >
              ♡ {showFavorites ? "Show All" : "Favorites Only"}
            </button>
          </div>

          <div className="planet-grid">
            {filteredPlanets.map((planet) => (
              <article className="planet-card" key={planet.name}>
                <button
                  className="heart-button"
                  onClick={() => toggleFavorite(planet.name)}
                  aria-label={`Toggle ${planet.name} favorite`}
                >
                  {favorites.includes(planet.name) ? "♥" : "♡"}
                </button>

                <div className="planet-visual">
                  <div className={`planet-ball ${planet.color}`}></div>
                </div>

                <p className="planet-type">{planet.type}</p>
                <h3>{planet.name}</h3>
                <p className="planet-distance">
                  From Sun: {planet.distance}
                </p>

                <button
                  className="details-button"
                  onClick={() => setSelected(planet)}
                >
                  Explore Planet →
                </button>
              </article>
            ))}
          </div>

          {filteredPlanets.length === 0 && (
            <p className="no-results">
              No planets found. Try another search!
            </p>
          )}
        </section>

        <section className="about-section" id="about">
          <p className="eyebrow">BEYOND OUR WORLD</p>
          <h2>Space is full of wonders.</h2>
          <p>
            Our solar system is home to eight unique planets.
            Each one has its own atmosphere, surface, and mysteries
            waiting to be discovered.
          </p>
          <div className="space-stat">
            <div><strong>8</strong><span>Planets</span></div>
            <div><strong>1</strong><span>Solar System</span></div>
            <div><strong>∞</strong><span>Discoveries</span></div>
          </div>
        </section>
      </main>

      <footer className="astro-footer">
        <h3>✦ ASTROWORLD</h3>
        <p>Keep looking up. The universe is waiting.</p>
        <p>© 2026 AstroWorld | Space Explorer</p>
      </footer>

      {selected && (
        <div className="planet-modal" onClick={() => setSelected(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setSelected(null)}
            >
              ✕
            </button>

            <div className="modal-planet">
              <div className={`planet-ball ${selected.color}`}></div>
            </div>

            <p className="eyebrow">{selected.type}</p>
            <h2>{selected.name}</h2>
            <p>{selected.fact}</p>
            <div className="planet-info">
              <p><strong>Distance from Sun:</strong> {selected.distance}</p>
              <p><strong>Diameter:</strong> {selected.size}</p>
            </div>

            <button
              className="explore-button"
              onClick={() => toggleFavorite(selected.name)}
            >
              {favorites.includes(selected.name)
                ? "♥ Remove Favorite"
                : "♡ Add to Favorites"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AstroWorld;
