
function Navbar({ searchTerm, setSearchTerm, currentUser }) {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <h2>Connect<span>Hub.</span></h2>
      </div>

      <div className="nav-search">
        🔍
        <input
          placeholder="Search posts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="nav-user">
        {currentUser.avatar ? (
          <img
            src={currentUser.avatar}
            alt="Profile"
            className="nav-avatar"
          />
        ) : (
          <div className="avatar">
            {currentUser.name.slice(0, 2).toUpperCase()}
          </div>
        )}

        <span>{currentUser.name}</span>
      </div>
    </nav>
  );
}

export default Navbar;
