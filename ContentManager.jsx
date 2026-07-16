import React, { useState } from "react";

function ContentManager() {
  const [post, setPost] = useState("");

  return (
    <div className="content-manager">
      <h2>Create New Post</h2>

      <textarea
        rows="6"
        placeholder="Write your post here..."
        value={post}
        onChange={(e) => setPost(e.target.value)}
      />

      <p>
        <strong>Characters Typed:</strong> {post.length}
      </p>
    </div>
  );
}

export default ContentManager;