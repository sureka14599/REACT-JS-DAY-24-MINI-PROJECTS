import { useState } from "react";

const JOKE_API_URL = "https://official-joke-api.appspot.com/random_joke";

function JokeGeneratorWithError() {
  const [joke, setJoke] = useState(null);
  const [status, setStatus] = useState("idle"); 
  const [errorMessage, setErrorMessage] = useState("");

  const fetchJoke = () => {
    setStatus("loading");
    setErrorMessage("");
    setJoke(null);

    fetch(JOKE_API_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch joke. HTTP status " + res.status);
        }
        return res.json();
      })
      .then((data) => {
        setJoke(data);
        setStatus("success");
      })
      .catch((error) => {
        setStatus("error");
        setErrorMessage(error.message);
      });
  };

  return (
    <div className="card">
      <h2>Mini Project 4: Random Joke Generator</h2>
      <p className="description">
        Click the button to fetch a random joke. If the API fails, a fallback
        message is shown instead of crashing the app.
      </p>

      <button className="btn" onClick={fetchJoke} disabled={status === "loading"}>
        {status === "loading" ? "Loading..." : "Get Joke"}
      </button>

      {status === "success" && joke && (
        <div className="joke-card">
          <p className="joke-setup">{joke.setup}</p>
          <p className="joke-punchline">{joke.punchline}</p>
        </div>
      )}

      {status === "error" && (
        <div className="error-fallback">
          <p>Could not load joke right now.</p>
          <p className="error-details">Reason: {errorMessage}</p>
        </div>
      )}
    </div>
  );
}

export default JokeGeneratorWithError;
