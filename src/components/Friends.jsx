
function Friends({
  requests,
  friends,
  onAccept,
  onReject,
}) {
  return (
    <div className="card friends-page">
      <h2>👥 Friend Requests</h2>

      {requests.length === 0 ? (
        <p>No pending friend requests.</p>
      ) : (
        requests.map((user) => (
          <div className="friend-item" key={user.username}>
            <div className="avatar">
              {user.name.slice(0, 2).toUpperCase()}
            </div>

            <strong>{user.name}</strong>

            <button onClick={() => onAccept(user.username)}>
              Accept
            </button>

            <button
              className="delete-btn"
              onClick={() => onReject(user.username)}
            >
              Reject
            </button>
          </div>
        ))
      )}

      <hr />

      <h3>My Friends ({friends.length})</h3>

      {friends.map((username) => (
        <p key={username}>👤 @{username}</p>
      ))}
    </div>
  );
}

export default Friends;
