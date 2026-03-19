import React, { useState } from 'react';
import './styles.css';
import PostForm from './components/PostForm';
import PostList from './components/PostList';

const App = () => {
  // Navigation state: 'dashboard' or 'create'
  const [view, setView] = useState('dashboard');

  // Main list of posts
  const [posts, setPosts] = useState([
    { 
      id: 1, 
      name: 'Admin',
      url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500', 
      caption: 'Welcome to the new Social Dashboard!' 
    },
    { 
      id: 2, 
      name: 'Student',
      url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500', 
      caption: 'I love building projects in React!' 
    }
  ]);

  // Add a new post
  const handleAddPost = (postData) => {
    const newPost = {
      id: Date.now(),
      ...postData
    };
    
    setPosts([newPost, ...posts]);
    setView('dashboard'); // Go back to dashboard after adding
  };

  // Edit a post
  const handleEditPost = (id, updatedData) => {
    const updatedPosts = posts.map((post) => {
      if (post.id === id) {
        return { ...post, ...updatedData };
      }
      return post;
    });
    setPosts(updatedPosts);
  };

  // Delete a post
  const handleDeletePost = (id) => {
    if (window.confirm('Delete this post?')) {
      const filteredPosts = posts.filter((post) => post.id !== id);
      setPosts(filteredPosts);
    }
  };

  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-content">
          <h2 style={{ margin: 0 }}>SocialApp</h2>
          <div className="nav-links">
            <span onClick={() => setView('dashboard')}>Dashboard</span>
            <span onClick={() => setView('create')}>Create</span>
          </div>
        </div>
      </nav>

      <div className="main-content">
        {view === 'dashboard' ? (
          <div className="container">
            <h1>Activity Feed</h1>
            <PostList 
              posts={posts} 
              onEdit={handleEditPost} 
              onDelete={handleDeletePost} 
            />
          </div>
        ) : (
          <PostForm 
            onAddPost={handleAddPost} 
            onCancel={() => setView('dashboard')} 
          />
        )}
      </div>
    </div>
  );
};

export default App;
