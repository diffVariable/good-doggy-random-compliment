import { useState } from "react";
import "./App.css";
import { getRandomCompliment } from "./constants/dogCompliments";

function App() {
  const [compliment, setCompliment] = useState<string>("");
  const [stampKey, setStampKey] = useState(0);

  const generate = () => {
    setCompliment(getRandomCompliment());
    setStampKey((k) => k + 1);
  };

  return (
    <div className="page">
      <header className="header">
        <div className="breed-badges">
          <span className="badge badge--pug">Gus</span>
          <span className="badge-heart" aria-hidden="true">
            ♥
          </span>
          <span className="badge badge--golden">Umi</span>
          <span className="badge-heart" aria-hidden="true">
            ♥
          </span>
          <span className="badge badge--pug">Clay</span>
        </div>
        <h1 className="title">Good Doggy</h1>
        <p className="subtitle">tell them how you really feel</p>
      </header>

      <main className="main">
        <div className="card" key={stampKey}>
          <div className="card-tape" aria-hidden="true" />
          {compliment ? (
            <blockquote className="quote">{compliment}</blockquote>
          ) : (
            <div className="card-placeholder">
              <span className="placeholder-paw" aria-hidden="true">
                🐾
              </span>
              <span className="placeholder-text">press the stamp below</span>
            </div>
          )}
          <div className="card-corner card-corner--tl" aria-hidden="true" />
          <div className="card-corner card-corner--tr" aria-hidden="true" />
          <div className="card-corner card-corner--bl" aria-hidden="true" />
          <div className="card-corner card-corner--br" aria-hidden="true" />
        </div>
      </main>

      <div className="stamp-zone">
        <button className="stamp-btn" onClick={generate}>
          <span>Compliment Dog</span>
        </button>
      </div>

      <footer className="footer">
        <span>made with love</span>
        <span className="footer-dot" aria-hidden="true">
          ·
        </span>
        <span>always</span>
        <span className="footer-dot" aria-hidden="true">
          ·
        </span>
        <span>forever</span>
      </footer>
    </div>
  );
}

export default App;
