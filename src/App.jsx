import { useState } from "react";
import "./App.css";

const API_URL = "https://official-joke-api.appspot.com/random_joke";

// Replace this text with the exact wording from the Crio page
const ERROR_MESSAGE = "Could not fetch a joke. Try again.";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJoke = async () => {
    setJoke(null);
    setError("");
    setLoading(true);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const data = await response.json();
      setJoke(data);
    } catch (err) {
      console.error(err);
      setError(ERROR_MESSAGE);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
    <h1>Random Joke</h1>
    <p>Click the button to fetch a fresh one.</p>

    <button onClick={fetchJoke} disabled={loading}>
      {loading ? "Fetching..." : "Fetch joke"}
    </button>

      {!joke && !loading && !error && <p>No joke yet.</p>}

      {joke && (
        <div className="joke">
          <p className="setup">{joke.setup}</p>
          <p className="punchline">{joke.punchline}</p>
        </div>
      )}

      {error && (
        <div>
          <p className="error">{error}</p>
          <button onClick={fetchJoke}>Try again</button>
        </div>
      )}
    </div>
  );
}

export default App;