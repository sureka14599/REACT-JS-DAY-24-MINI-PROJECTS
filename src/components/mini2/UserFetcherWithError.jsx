import { useEffect, useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/users/1";

function UserFetcherWithError() {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("idle");
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    let isMounted = true;
    setStatus("loading");
    setApiError("");
    setUser(null);

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch user data. HTTP status " + res.status);
        }
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        setUser(data);
        setStatus("success");
      })
      .catch((error) => {
        if (!isMounted) return;
        setStatus("error");
        setApiError(error.message);
        throw error;
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (status === "loading") {
    return (
      <div className="card">
        <h2>Mini Project 2: API Fetch Error Boundary</h2>
        <p className="description">Loading user data from API...</p>
        <p>Loading...</p>
      </div>
    );
  }

  if (status === "error") {
    throw new Error(apiError || "Unknown API error");
  }

  return (
    <div className="card">
      <h2>Mini Project 2: API Fetch Error Boundary</h2>
      <p className="description">
        This component fetches user data from an API and throws an error if the
        request fails, showing a custom fallback UI.
      </p>
      {user && (
        <div className="user-card">
          <p>
            <span className="label">Name:</span> {user.name}
          </p>
          <p>
            <span className="label">Email:</span> {user.email}
          </p>
          <p>
            <span className="label">Username:</span> {user.username}
          </p>
        </div>
      )}
    </div>
  );
}

export default UserFetcherWithError;
