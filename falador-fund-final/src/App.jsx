import { useState, useEffect } from "react";
import "./osrs-theme.css";

function QuestScroll({ onAccept }) {
  return (
    <div className="quest-scroll-backdrop">
      <div className="quest-scroll">
        <h2>🪶 A New Adventure Awaits</h2>
        <p>
          Brave adventurer, welcome to the realm of the <strong>Falador Fund</strong>.<br />
          Your mission: Meme, pump, and prosper.<br />
          May the gods of Gielinor bless your bags.
        </p>
        <button className="osrs-button mt-4" onClick={onAccept}>
          Accept Quest
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [memes, setMemes] = useState([]);
  const [newMeme, setNewMeme] = useState("");
  const [showQuest, setShowQuest] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("questScrollSeen");
    if (!seen) setShowQuest(true);
  }, []);

  const handleAddMeme = () => {
    if (newMeme.trim()) {
      setMemes([{ url: newMeme, id: Date.now() }, ...memes]);
      setNewMeme("");
    }
  };

  const acceptQuest = () => {
    localStorage.setItem("questScrollSeen", "true");
    setShowQuest(false);
  };

  return (
    <div className="osrs-bg osrs-text osrs-container">
      {showQuest && <QuestScroll onAccept={acceptQuest} />}

      <header className="osrs-panel text-center">
        <h1 className="osrs-title">The Falador Fund</h1>
        <p className="osrs-subtitle">A community-powered OSRS meme coin</p>
      </header>

      <main className="osrs-main">
        <section className="osrs-panel text-center">
          <h2 className="osrs-heading">Join the Fun & Fortune</h2>
          <p>Pump it like it’s 2007 in Falador Park</p>
          <button className="osrs-button">Buy $DURIAL321</button>
        </section>

        <section className="osrs-panel">
          <h3 className="osrs-heading">🧙 What is the Falador Fund?</h3>
          <p>
            The Falador Fund is a meme coin inspired by the Old School RuneScape city of dreams.
            It’s not just a token—it’s a revolution in pixelated finance.
            Rally the knights, summon thots, and ride the wave of pure chaos.
          </p>
        </section>

        <div className="grid sm:grid-cols-2 gap-6">
          <section className="osrs-panel">
            <h3 className="osrs-heading">Post Your RuneScape Memes</h3>
            <input
              type="url"
              placeholder="Paste image URL of your meme..."
              className="osrs-input"
              value={newMeme}
              onChange={(e) => setNewMeme(e.target.value)}
            />
            <button onClick={handleAddMeme} className="osrs-button mt-2">Add Meme</button>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              {memes.map((meme) => (
                <img key={meme.id} src={meme.url} alt="RuneScape Meme" className="rounded shadow" />
              ))}
            </div>
          </section>

          <section className="osrs-panel">
            <h3 className="osrs-heading">Join the Clan</h3>
            <a href="https://twitter.com" className="osrs-button block my-2">Twitter</a>
            <a href="https://discord.com" className="osrs-button block">Discord</a>
          </section>
        </div>
      </main>

      <footer className="osrs-footer">
        Made by adventurers of the $DURIAL321 realm — 2025
      </footer>
    </div>
  );
}
