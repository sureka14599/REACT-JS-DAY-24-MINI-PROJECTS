import "./styles/App.css";
import ErrorBoundary from "./components/ErrorBoundary";
import CounterWithError from "./components/mini1/CounterWithError";
import UserFetcherWithError from "./components/mini2/UserFetcherWithError";
import FormWithError from "./components/mini3/FormWithError";
import JokeGeneratorWithError from "./components/mini4/JokeGeneratorWithError";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Error Handling Mini Projects</h1>
      
      </header>

      <main className="grid">
        <ErrorBoundary fallbackMessage="Counter failed. Please try again.">
          <CounterWithError />
        </ErrorBoundary>

        <ErrorBoundary fallbackMessage="User data could not be loaded.">
          <UserFetcherWithError />
        </ErrorBoundary>

        {/* Form handles its own validation; no ErrorBoundary needed */}
        <FormWithError />

        <ErrorBoundary fallbackMessage="Joke service is temporarily unavailable.">
          <JokeGeneratorWithError />
        </ErrorBoundary>
      </main>
    </div>
  );
}

export default App;
