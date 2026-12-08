
import { useState, useEffect } from "react";

import Footer from "./components/Footer";
import Auth from "./components/Auth";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import CreatePost from "./components/CreatePost";
import PostCard from "./components/PostCard";
import RightSidebar from "./components/RightSidebar";
import Messages from "./components/Messages";
import Notifications from "./components/Notifications";
import Friends from "./components/Friends";
import ProfileUpload from "./components/ProfileUpload";

import initialPosts from "./data/initialPosts";

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [users, setUsers] = useState(() =>
    readStorage("connecthub_users", [])
  );

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = readStorage("connecthub_session", null);

    if (!saved) return null;

    const users = readStorage("connecthub_users", []);

    return users.find((u) => u.username === saved.username) || null;
  });

  const [posts, setPosts] = useState(() =>
    readStorage("connecthub_posts", initialPosts)
  );

  const [messages, setMessages] = useState(() =>
    readStorage("connecthub_messages", [])
  );

  const [notifications, setNotifications] = useState(() =>
    readStorage("connecthub_notifications", [])
  );

  const [requests, setRequests] = useState(() =>
    readStorage("connecthub_requests", [])
  );

  const [friends, setFriends] = useState(() =>
    readStorage("connecthub_friends", [])
  );

  const [activeView, setActiveView] = useState("home");
  const [searchTerm, setSearchTerm] = useState("");

  const [darkMode, setDarkMode] = useState(() =>
    readStorage("connecthub_dark", false)
  );

  useEffect(() => {
    localStorage.setItem("connecthub_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("connecthub_posts", JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem("connecthub_messages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem(
      "connecthub_notifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("connecthub_requests", JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem("connecthub_friends", JSON.stringify(friends));
  }, [friends]);

  useEffect(() => {
    localStorage.setItem("connecthub_dark", JSON.stringify(darkMode));
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(
        "connecthub_session",
        JSON.stringify({ username: currentUser.username })
      );
    } else {
      localStorage.removeItem("connecthub_session");
    }
  }, [currentUser]);

  const notify = (username, text) => {
    if (username === currentUser.username) return;

    const sender = currentUser;

    setNotifications((old) => [
      {
        id: Date.now() + Math.random(),
        username,
        text: `${sender.name} ${text}`,
        avatar: sender.avatar,
        time: "Just now",
        read: false,
      },
      ...old,
    ]);
  };

  const handleLogin = (user) => {
    setUsers((old) =>
      old.some((u) => u.username === user.username)
        ? old.map((u) => u.username === user.username ? user : u)
        : [...old, user]
    );

    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveView("home");
  };

  const updateProfile = (updatedUser) => {
    setCurrentUser(updatedUser);

    setUsers((old) =>
      old.map((u) =>
        u.username === updatedUser.username ? updatedUser : u
      )
    );

    setPosts((old) =>
      old.map((post) =>
        post.username === updatedUser.username
          ? { ...post, name: updatedUser.name, avatar: updatedUser.avatar }
          : post
      )
    );
  };

  const createPost = (newPost) => {
    setPosts((old) => [newPost, ...old]);
  };

  const editPost = (postId, content) => {
    setPosts((old) =>
      old.map((post) =>
        post.id === postId && post.username === currentUser.username
          ? { ...post, content }
          : post
      )
    );
  };

  const deletePost = (postId) => {
    const post = posts.find((p) => p.id === postId);

    if (!post || post.username !== currentUser.username) return;

    if (window.confirm("Delete this post?")) {
      setPosts((old) => old.filter((p) => p.id !== postId));
    }
  };

  const likePost = (postId) => {
    const post = posts.find((p) => p.id === postId);

    if (!post) return;

    const alreadyLiked = post.likes.includes(currentUser.username);

    setPosts((old) =>
      old.map((p) =>
        p.id === postId
          ? {
              ...p,
              likes: alreadyLiked
                ? p.likes.filter((u) => u !== currentUser.username)
                : [...p.likes, currentUser.username],
            }
          : p
      )
    );

    if (!alreadyLiked) {
      notify(post.username, "liked your post.");
    }
  };

  const addComment = (postId, text) => {
    const post = posts.find((p) => p.id === postId);

    if (!post) return;

    setPosts((old) =>
      old.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: Date.now(),
                  username: currentUser.username,
                  text,
                },
              ],
            }
          : p
      )
    );

    notify(post.username, "commented on your post.");
  };

  const sendMessage = (to, text) => {
    setMessages((old) => [
      ...old,
      {
        id: Date.now(),
        from: currentUser.username,
        to,
        text,
        time: new Date().toLocaleString(),
      },
    ]);
  };

  const sendRequest = (username) => {
    if (
      username === currentUser.username ||
      friends.includes(username) ||
      requests.some((r) =>
        r.from === currentUser.username && r.to === username
      ) ||
      requests.some((r) =>
        r.from === username && r.to === currentUser.username
      )
    ) return;

    setRequests((old) => [
      ...old,
      {
        id: Date.now(),
        from: currentUser.username,
        to: username,
      },
    ]);

    notify(username, "sent you a friend request.");
  };

  const acceptRequest = (username) => {
    const request = requests.find(
      (r) => r.from === username && r.to === currentUser.username
    );

    if (!request) return;

    setFriends((old) => [...new Set([...old, username])]);

    setRequests((old) =>
      old.filter((r) => r.id !== request.id)
    );
  };

  const rejectRequest = (username) => {
    setRequests((old) =>
      old.filter(
        (r) =>
          !(r.from === username && r.to === currentUser.username)
      )
    );
  };

  const markAllRead = () => {
    setNotifications((old) =>
      old.map((n) => ({ ...n, read: true }))
    );
  };

  if (!currentUser) {
    return <Auth onLogin={handleLogin} />;
  }

  const filteredPosts = posts.filter((post) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      post.content.toLowerCase().includes(search) ||
      post.name.toLowerCase().includes(search) ||
      post.username.toLowerCase().includes(search);

    const matchesProfile =
      activeView !== "profile" ||
      post.username === currentUser.username;

    return matchesSearch && matchesProfile;
  });

  const receivedRequests = requests.filter(
    (r) => r.to === currentUser.username
  );

  const following = users.filter((u) =>
    friends.includes(u.username)
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="app">
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        currentUser={currentUser}
      />

      <div className="main-layout">
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          currentUser={currentUser}
          onLogout={handleLogout}
          pendingCount={receivedRequests.length}
        />

        <main className="feed">
          <div className="page-toolbar">
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
            <span>🔔 {unreadCount} unread</span>
          </div>

          {activeView === "home" && (
            <>
              <h2>Your Feed</h2>

              <CreatePost
                currentUser={currentUser}
                onCreatePost={createPost}
              />

              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUser={currentUser}
                  onLike={likePost}
                  onDelete={deletePost}
                  onAddComment={addComment}
                  onEditPost={editPost}
                />
              ))}

              {filteredPosts.length === 0 && <p>No posts found.</p>}
            </>
          )}

          {activeView === "explore" && (
            <>
              <h2>Explore Posts</h2>

              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUser={currentUser}
                  onLike={likePost}
                  onDelete={deletePost}
                  onAddComment={addComment}
                  onEditPost={editPost}
                />
              ))}
            </>
          )}

          {activeView === "profile" && (
            <div className="card">
              <h2>My Profile</h2>

              <ProfileUpload
                currentUser={currentUser}
                onUpdateProfile={updateProfile}
              />

              <h3>{currentUser.name}</h3>
              <p>@{currentUser.username}</p>
              <p>{posts.filter(
                (p) => p.username === currentUser.username
              ).length} Posts</p>

              <h3>My Posts</h3>

              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUser={currentUser}
                  onLike={likePost}
                  onDelete={deletePost}
                  onAddComment={addComment}
                  onEditPost={editPost}
                />
              ))}
            </div>
          )}

          {activeView === "messages" && (
            <Messages
              currentUser={currentUser}
              users={users}
              messages={messages}
              onSendMessage={sendMessage}
            />
          )}

          {activeView === "notifications" && (
            <Notifications
              notifications={notifications.filter(
                (n) => n.username === currentUser.username
              )}
              onReadAll={markAllRead}
            />
          )}

          {activeView === "friends" && (
            <Friends
              requests={receivedRequests.map((r) =>
                users.find((u) => u.username === r.from)
              ).filter(Boolean)}
              friends={friends}
              onAccept={acceptRequest}
              onReject={rejectRequest}
            />
          )}
        </main>

<RightSidebar
  users={users}
  currentUser={currentUser}
  friends={friends}
  onFollow={sendRequest}
/>
      </div>
       <Footer />
    </div>
  );
}

export default App;
