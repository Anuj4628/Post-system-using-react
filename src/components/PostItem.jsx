import React, { useState } from 'react';

// This component displays a post with Name, Image, and Caption
const PostItem = ({ post, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(post.name);
  const [editCaption, setEditCaption] = useState(post.caption);
  const [editUrl, setEditUrl] = useState(post.url);

  const handleUpdate = () => {
    if (editName.trim() === '' || editCaption.trim() === '') {
      alert('Name and Caption cannot be empty!');
      return;
    }

    onEdit(post.id, {
      name: editName,
      caption: editCaption,
      url: editUrl
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(post.name);
    setEditCaption(post.caption);
    setEditUrl(post.url);
    setIsEditing(false);
  };

  return (
    <div className="post-item">
      {isEditing ? (
        // Edit Mode
        <div>
          <label>Image URL:</label>
          <input 
            type="text" 
            className="edit-input"
            value={editUrl}
            onChange={(e) => setEditUrl(e.target.value)}
          />
          <label>Name:</label>
          <input 
            type="text" 
            className="edit-input"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <label>Caption:</label>
          <input 
            type="text" 
            className="edit-input"
            value={editCaption}
            onChange={(e) => setEditCaption(e.target.value)}
          />
          <div className="post-actions">
            <button className="save-btn" onClick={handleUpdate}>Save</button>
            <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
          </div>
        </div>
      ) : (
        // Display Mode
        <div>
          <h3 className="post-name">{post.name}</h3>
          
          {post.url && (
            <img 
              src={post.url} 
              alt="Post content" 
              className="post-image" 
              onError={(e) => { e.target.style.display = 'none'; }} // Hide if link is broken
            />
          )}
          
          <p className="post-text">{post.caption}</p>
          
          <div className="post-actions">
            <button className="edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="delete-btn" onClick={() => onDelete(post.id)}>Delete</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostItem;
