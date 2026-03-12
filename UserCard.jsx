// 🔴 SONAR ISSUE: prop-types not validated (code smell)
function UserCard({ user }) {
  // 🔴 SONAR ISSUE: duplicate logic - same formatting done twice inline
  const fullName = user.firstName + " " + user.lastName;
  const displayName = user.firstName + " " + user.lastName;

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "1rem",
        marginTop: "1rem",
        maxWidth: "320px",
      }}
    >
      <h2>{fullName}</h2>
      <p>Display: {displayName}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}

export default UserCard;
