import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [word, setWord] = useState("");
  const [query, setQuery] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dark, setDark] = useState(true);

  useEffect(() => {
    if (!query) return;

    const fetchWord = async () => {
      try {
        setLoading(true);
        setError("");
        setData(null);

        const res = await axios.get(
          `https://api.dictionaryapi.dev/api/v2/entries/en/${query}`
        );

        setData(res.data[0]);
      } catch {
        setError("Word not found ❌");
      } finally {
        setLoading(false);
      }
    };

    fetchWord();
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!word.trim()) return;
    setQuery(word);
  };

  const playAudio = () => {
    const audio = data?.phonetics?.find(p => p.audio)?.audio;
    if (audio) new Audio(audio).play();
  };

  return (
    <div className={dark ? "container dark" : "container light"}>

      {/* Toggle Theme */}
      <button
        className="theme-btn"
        onClick={() => setDark(!dark)}
      >
        {dark ? "☀ Light" : "🌙 Dark"}
      </button>

      <h1 className="title">📖 Dictionary App</h1>

      {/* Search */}
      <form onSubmit={handleSearch} className="search-box">
        <input
          className="input-field"
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="Enter a word..."
        />
        <button className="button">Search</button>
      </form>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {data && (
        <div className="card">

          <div className="word-row">
            <h2 className="word">{data.word}</h2>

            {/* Audio Button */}
            <button className="audio-btn" onClick={playAudio}>
              🔊
            </button>
          </div>

          <p className="phonetic">{data.phonetic}</p>

          {data.meanings.map((meaning, index) => (
            <div key={index}>
              <p className="part">{meaning.partOfSpeech}</p>

              {meaning.definitions.map((def, i) => (
                <div key={i}>
                  <p className="definition">• {def.definition}</p>

                  {def.example ? (
                    <p className="example">
                      Example: {def.example}
                    </p>
                  ) : (
                    <p className="example muted">
                      No example available
                    </p>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;