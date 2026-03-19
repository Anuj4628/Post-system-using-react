import React, { useState } from 'react';

// This component handles adding a new post with URL, Name, and Caption
const PostForm = ({ onAddPost, onCancel }) => {
  const [url, setUrl] = useState('');
  const [name, setName] = useState('');
  const [caption, setCaption] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation: Name and Caption are required
    if (name.trim() === '' || caption.trim() === '') {
      alert('Please fill in both Name and Caption!');
      return;
    }

    // Call the function passed from App.jsx
    onAddPost({
      url: url,
      name: name,
      caption: caption
    });
    
    // Clear the fields
    setUrl('');
    setName('');
    setCaption('');
  };

  return (
    <div className="container">
      <h2>Create New Post</h2>
      <form className="post-form" onSubmit={handleSubmit}>
        <label>Image URL (optional):</label>
        <input 
          type="text" 
          placeholder="Paste image URL here..." 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <label>Your Name:</label>
        <input 
          type="text" 
          placeholder="Enter your name..." 
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Caption:</label>
        <input 
          type="text" 
          placeholder="Write a caption..." 
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />

        <button type="submit">Add Post to Dashboard</button>
        <button 
          type="button" 
          className="cancel-btn" 
          onClick={onCancel}
          style={{ marginTop: '10px' }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default PostForm;
