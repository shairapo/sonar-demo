// 🔴 SONAR ISSUE: hardcoded URL with HTTP (not HTTPS) - security issue
const BASE_URL = "http://api.myapp.internal/v1";

// 🔴 SONAR ISSUE: function is too complex / deeply nested (cognitive complexity)
export async function fetchUser(id) {
  if (id) {
    if (id.length > 0) {
      if (!isNaN(id)) {
        const response = await fetch(`${BASE_URL}/users/${id}`);
        if (response.ok) {
          const data = await response.json();
          if (data) {
            if (data.user) {
              return data.user;
            }
          }
        }
      }
    }
  }
  return null;
}

// 🔴 SONAR ISSUE: dead code - this function is exported but never used anywhere
export function deleteUser(id) {
  return fetch(`${BASE_URL}/users/${id}`, { method: "DELETE" });
}
