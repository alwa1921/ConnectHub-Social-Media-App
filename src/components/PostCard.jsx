
import { useState } from "react";

function PostCard({
  post,
  currentUser,
  onLike,
  onDelete,
  onAddComment,
  onEditPost,
}) {
  const [comment, setComment] = useState("");
  const [editing, setEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);

  const isLiked = post.likes.includes(currentUser.username);
  const isOwner = post.username === currentUser.username;

  const handleComment = (e) => {
    e.preventDefault();

    if (!comment.trim()) return;

    onAddComment(post.id, comment);
    setComment("");
  };

  const saveEdit = () => {
    if (!editContent.trim()) return;

    onEditPost(post.id, editContent);
    setEditing(false);
  };

  return (
    <div className="post-card card">
      <div className="post-header">
        <div className="post-user">
<div className="avatar">
  {post.avatar?.startsWith("data:image/") ? (
    <img
      src={post.avatar}
      alt="User"
      className="post-avatar-image"
    />
  ) : (
    post.avatar || post.name.slice(0, 2).toUpperCase()
  )}
</div>

          <div>
            <h3>{post.name}</h3>
            <small>@{post.username} · {post.time}</small>
          </div>
        </div>

        {isOwner && (
          <div className="post-menu">
            <button onClick={() => {
              setEditContent(post.content);
              setEditing(!editing);
            }}>
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => onDelete(post.id)}
            >
              Delete
            </button>
          </div>
        )}
      </div>

      <div className="post-content">
        {editing ? (
          <div>
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
            />

            <button onClick={saveEdit}>Save</button>
            <button onClick={() => setEditing(false)}>Cancel</button>
          </div>
        ) : (
          <p>{post.content}</p>
        )}

        {post.image && (
          <img src={post.image} alt="Post" className="post-image" />
        )}
      </div>

      <div className="post-stats">
        <span>❤️ {post.likes.length} Likes</span>
        <span>💬 {post.comments.length} Comments</span>
      </div>

      <div className="post-actions">
        <button
          className={isLiked ? "liked" : ""}
          onClick={() => onLike(post.id)}
        >
          ❤️ {isLiked ? "Liked" : "Like"}
        </button>

        <button
          onClick={() =>
            document.getElementById(`comment-${post.id}`)?.focus()
          }
        >
          💬 Comment
        </button>
      </div>

      <div className="comments-section">
        {post.comments.map((item) => (
          <div className="comment" key={item.id}>
            <strong>@{item.username}</strong>
            <span>{item.text}</span>
          </div>
        ))}

        <form onSubmit={handleComment} className="comment-form">
          <input
            id={`comment-${post.id}`}
            placeholder="Write a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

export default PostCard;
