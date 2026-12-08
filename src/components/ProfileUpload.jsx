
function ProfileUpload({ currentUser, onUpdateProfile }) {
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image");
      return;
    }

    if (file.size > 1024 * 1024) {
      alert("Image must be smaller than 1 MB");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      onUpdateProfile({
        ...currentUser,
        avatar: reader.result,
      });
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="profile-upload">
      {currentUser.avatar ? (
        <img
          src={currentUser.avatar}
          alt="Profile"
          className="profile-picture"
        />
      ) : (
        <div className="avatar large">
          {currentUser.name.slice(0, 2).toUpperCase()}
        </div>
      )}

      <label className="upload-label">
        Change Profile Picture
        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          hidden
        />
      </label>
    </div>
  );
}

export default ProfileUpload;
