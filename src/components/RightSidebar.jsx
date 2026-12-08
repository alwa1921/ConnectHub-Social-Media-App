
function RightSidebar({ users, currentUser, friends, onFollow }) {
  const suggestions = users.filter(
    (user) =>
      user.username !== currentUser.username &&
      !friends.includes(user.username)
  );

  return (
    <aside className="right-sidebar">
      <div className="card trending">
        <h3>🔥 Trending Topics</h3>

        {["#ReactJS", "#JavaScript", "#WebDevelopment", "#Learning"].map(
          (topic) => (
            <div className="trend" key={topic}>
              <strong>{topic}</strong>
              <small>Technology and learning</small>
            </div>
          )
        )}
      </div>

      <div className="card suggestions">
        <h3>👥 Suggested People</h3>

        {suggestions.map((user) => (
          <div className="suggestion" key={user.username}>
            <div className="avatar">
              {user.name.slice(0, 2).toUpperCase()}
            </div>

            <div className="suggestion-info">
              <strong>{user.name}</strong>
              <small>@{user.username}</small>
            </div>

            <button onClick={() => onFollow(user.username)}>
              Add Friend
            </button>
          </div>
        ))}

        {suggestions.length === 0 && (
          <p>No suggestions available.</p>
        )}
      </div>
    </aside>
  );
}

export default RightSidebar;
