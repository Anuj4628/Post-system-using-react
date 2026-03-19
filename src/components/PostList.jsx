import React from 'react';
import PostItem from './PostItem';

// This component receives the full list and maps through it
const PostList = ({ posts, onEdit, onDelete }) => {
  return (
    <div className="post-list">
      {posts.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#888' }}>No posts yet. Start sharing!</p>
      ) : (
        posts.map((post) => (
          <PostItem 
            key={post.id} 
            post={post} 
            onEdit={onEdit} 
            onDelete={onDelete} 
          />
        ))
      )}
    </div>
  );
};

export default PostList;
