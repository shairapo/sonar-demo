import { useState } from "react";
import UserCard from "./UserCard";
import { fetchUser } from "./api";

// 🔴 SONAR ISSUE: hardcoded credential (security hotspot)
const API_KEY = "sk-abc123supersecretkey";

function App() {
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  // 🔴 SONAR ISSUE: unused variable
  const unusedConfig = { retries: 3, timeout: 5000 };

  async function handleSearch() {
    try {
      const result = await fetchUser(userId);
      setUser(result);
    } catch (e) {
      // 🔴 SONAR ISSUE: empty catch block (swallowed error)
    }
  }

  // 🔴 SONAR ISSUE: dangerouslySetInnerHTML with user input = XSS vulnerability
  function renderBio(bio) {
    return <div dangerouslySetInnerHTML={{ __html: bio }} />;
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>User Lookup</h1>

      <input
        type="text"
        placeholder="Enter user ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        style={{ marginRight: "8px", padding: "6px" }}
      />
      <button onClick={handleSearch} style={{ padding: "6px 12px" }}>
        Search
      </button>

      {user && (
        <>
          <UserCard user={user} />
          {renderBio(user.bio)}
        </>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default App;
