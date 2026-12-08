
function Sidebar({ activeView, setActiveView, currentUser, onLogout, pendingCount }) {
  const menu = [
    ["home", "🏠 Home"],
    ["explore", "🔎 Explore"],
    ["profile", "👤 My Profile"],
    ["messages", "💬 Messages"],
    ["notifications", "🔔 Notifications"],
    ["friends", "👥 Friends"],
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-profile">

<div className="avatar large">
  {currentUser.avatar ? (
    <img
      src={currentUser.avatar}
      alt="Profile"
    />
  ) : (
    currentUser.name.slice(0, 2).toUpperCase()
  )}
</div>


        <h3>{currentUser.name}</h3>
        <p>@{currentUser.username}</p>
      </div>

      <div className="sidebar-menu">
        {menu.map(([view, label]) => (
          <button
            key={view}
            className={activeView === view ? "active" : ""}
            onClick={() => setActiveView(view)}
          >
            {label}
            {view === "friends" && pendingCount > 0
              ? ` (${pendingCount})`
              : ""}
          </button>
        ))}

        <button onClick={onLogout}>🚪 Logout</button>
      </div>
    </aside>
  );
}

export default Sidebar;
