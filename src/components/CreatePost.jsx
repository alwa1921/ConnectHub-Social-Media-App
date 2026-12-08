
import { useState } from "react";

function CreatePost({ currentUser, onCreatePost }) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Select an image file");
      return;
    }

    if (file.size > 1024 * 1024) {
      alert("Image must be smaller than 1 MB");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => setImage(reader.result);

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!content.trim() && !image) {
      alert("Write something or select an image");
      return;
    }

    onCreatePost({
      id: Date.now(),
      username: currentUser.username,
      name: currentUser.name,
      avatar: currentUser.avatar || "",
      content,
      image,
      likes: [],
      comments: [],
      time: "Just now",
    });

    setContent("");
    setImage("");
    e.target.reset();
  };

  return (
    <div className="create-post card">
      <h3>Create a Post</h3>

      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <label className="upload-label">
          📷 Choose Image
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={handleImage}
          />
        </label>

        {image && (
          <div className="image-preview">
            <img src={image} alt="Preview" />
            <button type="button" onClick={() => setImage("")}>
              Remove image
            </button>
          </div>
        )}

        <button className="primary-btn" type="submit">
          Publish Post
        </button>
      </form>
    </div>
  );
}

export default CreatePost;
