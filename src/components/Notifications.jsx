
function Notifications({ notifications, onReadAll }) {
  return (
    <div className="card notifications-page">
      <div className="notification-heading">
        <h2>🔔 Notifications</h2>

        <button onClick={onReadAll}>
          Mark all as read
        </button>
      </div>

      {notifications.length === 0 ? (
        <p>No notifications yet.</p>
      ) : (
        notifications.map((item) => (
          <div
            key={item.id}
            className={`notification ${item.read ? "read" : "unread"}`}
          >
            <div className="avatar">{item.avatar || "🔔"}</div>

            <div>
              <p>{item.text}</p>
              <small>{item.time}</small>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Notifications;
