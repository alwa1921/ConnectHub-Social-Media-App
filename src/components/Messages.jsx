
import { useState } from "react";

function Messages({ currentUser, users, messages, onSendMessage }) {
  const contacts = users.filter(
    (user) => user.username !== currentUser.username
  );

  const [selectedUser, setSelectedUser] = useState(
    contacts[0]?.username || ""
  );

  const [message, setMessage] = useState("");

  const conversation = messages.filter(
    (item) =>
      (item.from === currentUser.username &&
        item.to === selectedUser) ||
      (item.from === selectedUser &&
        item.to === currentUser.username)
  );

  const send = (e) => {
    e.preventDefault();

    if (!message.trim() || !selectedUser) return;

    onSendMessage(selectedUser, message);
    setMessage("");
  };

  return (
    <div className="messages-page card">
      <div className="contacts">
        <h3>Messages</h3>

        {contacts.map((user) => (
          <button
            key={user.username}
            className={
              selectedUser === user.username ? "selected-contact" : ""
            }
            onClick={() => setSelectedUser(user.username)}
          >
            {user.name} (@{user.username})
          </button>
        ))}
      </div>

      <div className="chat-area">
        <h3>
          {contacts.find((u) => u.username === selectedUser)?.name ||
            "Select a contact"}
        </h3>

        <div className="chat-messages">
          {conversation.map((item) => (
            <div
              key={item.id}
              className={
                item.from === currentUser.username
                  ? "my-message"
                  : "their-message"
              }
            >
              {item.text}
              <small>{item.from}</small>
            </div>
          ))}

          {conversation.length === 0 && (
            <p>No messages yet. Start a conversation!</p>
          )}
        </div>

        <form onSubmit={send} className="chat-form">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a message..."
          />

          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

export default Messages;
