// pages/Community.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useUser } from '@clerk/clerk-react';
import { 
  Sparkles, Heart, MessageCircle, Share2, 
  MoreHorizontal, Edit2, Trash2, X, Check 
} from 'lucide-react';

export default function Community() {
  const { user } = useUser();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPostContent, setNewPostContent] = useState('');
  const [editingPostId, setEditingPostId] = useState(null);
  const [editContent, setEditContent] = useState('');

  const feedRef = useRef(null);

  // Simulate fetching posts
  useEffect(() => {
    setTimeout(() => {
      setPosts([
        {
          id: 1,
          userId: 'someone_else',
          user: {
            name: 'Priya Sharma',
            avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=9333EA&color=fff',
            plan: 'free'
          },
          type: 'image',
          prompt: 'Cyberpunk cityscape with neon lights',
          imageUrl: 'https://placehold.co/600x400/1e1e2f/4A7AFF?text=AI+Generated+City',
          likes: 56,
          comments: 12,
          timestamp: '5 hours ago',
          content: null
        },
        {
          id: 2,
          userId: 'someone_else',
          user: {
            name: 'Rahul Verma',
            avatar: 'https://ui-avatars.com/api/?name=Rahul+Verma&background=10B981&color=fff',
            plan: 'free'
          },
          type: 'blog-title',
          prompt: '10 productivity hacks for developers',
          content: '✅ The Ultimate Guide to Developer Productivity\n✅ 10 Tools Every Coder Needs\n✅ How to Stay Focused While Coding\n✅ The Pomodoro Technique for Programmers',
          likes: 18,
          comments: 3,
          timestamp: '1 day ago',
          imageUrl: null
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostContent.trim() || !user) return;

    const newPost = {
      id: Date.now(),
      userId: user.id,
      user: {
        name: user.fullName,
        avatar: user.imageUrl,
        plan: 'premium'
      },
      type: 'text',
      content: newPostContent,
      likes: 0,
      comments: 0,
      timestamp: 'Just now',
      prompt: null,
      imageUrl: null
    };
    setPosts([newPost, ...posts]);
    setNewPostContent('');
    // Scroll to top smoothly after new post
    if (feedRef.current) {
      feedRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEdit = (post) => {
    setEditingPostId(post.id);
    setEditContent(post.content || post.prompt || '');
  };

  const handleSaveEdit = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, content: editContent, prompt: editContent } 
        : post
    ));
    setEditingPostId(null);
    setEditContent('');
  };

  const handleCancelEdit = () => {
    setEditingPostId(null);
    setEditContent('');
  };

  const handleDelete = (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setPosts(posts.filter(post => post.id !== postId));
    }
  };

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const isCurrentUser = (postUserId) => {
    return user && postUserId === user.id;
  };

  return (
    <div className="max-w-3xl mx-auto text-white flex flex-col h-full">
      {/* Header with sparkle – fixed at top */}
      <div className="flex items-center gap-2 mb-6 flex-shrink-0">
        <Sparkles className="w-6 text-[#4A7AFF]" />
        <h1 className="text-2xl font-bold">Community</h1>
      </div>

      {/* Create Post Card – fixed below header */}
      <div className="flex-shrink-0 mb-6">
        <div className="bg-gray-900 rounded-xl border border-indigo-500/30 p-4 shadow-lg">
          <form onSubmit={handleCreatePost} className="flex gap-3">
            <img
              src={user?.imageUrl || 'https://ui-avatars.com/api/?name=User&background=4A7AFF&color=fff'}
              alt="Your avatar"
              className="w-10 h-10 rounded-full flex-shrink-0"
            />
            <div className="flex-1">
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="Share your AI creation or ask the community..."
                rows="2"
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition resize-none"
                tabIndex={-1}
                onMouseDown={(e) => e.preventDefault()}
              />
              <div className="flex justify-end mt-2">
                <button
                  type="submit"
                  disabled={!newPostContent.trim() || !user}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  Post
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Posts Feed – scrollable area */}
      {loading ? (
        <div className="bg-gray-900 rounded-xl border border-indigo-500/30 p-8 text-center flex-shrink-0">
          <p className="text-gray-400">Loading community posts...</p>
        </div>
      ) : (
        <div 
          ref={feedRef}
          className="flex-1 overflow-y-auto space-y-4 pr-1"
          style={{ overflowAnchor: 'none' }}
        >
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-gray-900 rounded-xl border border-indigo-500/30 p-5 shadow-lg"
            >
              {/* Post Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={post.user.avatar}
                    alt={post.user.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{post.user.name}</span>
                      {post.user.plan === 'premium' && (
                        <span className="text-xs bg-indigo-900/50 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500">
                          Premium
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400">{post.timestamp}</p>
                  </div>
                </div>
                
                {/* Action buttons */}
                <div className="flex items-center gap-1">
                  {isCurrentUser(post.userId) ? (
                    <>
                      <button
                        onClick={(e) => { e.preventDefault(); handleEdit(post); }}
                        className="p-1 text-gray-400 hover:text-indigo-400 transition"
                        title="Edit"
                        tabIndex={-1}
                        onMouseDown={(e) => e.preventDefault()}
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => { e.preventDefault(); handleDelete(post.id); }}
                        className="p-1 text-gray-400 hover:text-red-400 transition"
                        title="Delete"
                        tabIndex={-1}
                        onMouseDown={(e) => e.preventDefault()}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={(e) => e.preventDefault()}
                      className="p-1 text-gray-400 hover:text-gray-300"
                      tabIndex={-1}
                      onMouseDown={(e) => e.preventDefault()}
                    >
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Post Content */}
              <div className="mb-3">
                {editingPostId === post.id ? (
                  <div className="space-y-2">
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      rows="4"
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                      autoFocus
                      tabIndex={-1}
                      onMouseDown={(e) => e.preventDefault()}
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={handleCancelEdit}
                        className="px-3 py-1 bg-gray-800 text-gray-300 rounded-lg border border-gray-700 hover:bg-gray-700 transition flex items-center gap-1"
                        tabIndex={-1}
                        onMouseDown={(e) => e.preventDefault()}
                      >
                        <X className="w-4 h-4" />
                        Cancel
                      </button>
                      <button
                        onClick={() => handleSaveEdit(post.id)}
                        className="px-3 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center gap-1"
                        tabIndex={-1}
                        onMouseDown={(e) => e.preventDefault()}
                      >
                        <Check className="w-4 h-4" />
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {post.type === 'image' && post.imageUrl ? (
                      <div>
                        {post.prompt && (
                          <p className="text-indigo-300 text-sm mb-2">✨ {post.prompt}</p>
                        )}
                        <img
                          src={post.imageUrl}
                          alt="AI generated"
                          className="rounded-lg border border-gray-700 max-h-96 w-full object-cover"
                        />
                      </div>
                    ) : post.type === 'article' || post.type === 'blog-title' ? (
                      <div>
                        {post.prompt && (
                          <p className="text-indigo-300 text-sm mb-1">📝 {post.prompt}</p>
                        )}
                        <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                          <p className="text-gray-200 whitespace-pre-wrap">{post.content}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-200 whitespace-pre-wrap">{post.content}</p>
                    )}
                  </>
                )}
              </div>

              {/* Post Actions */}
              <div className="flex items-center gap-6 pt-2 border-t border-gray-800">
                <button
                  onClick={(e) => { e.preventDefault(); handleLike(post.id); }}
                  className="flex items-center gap-1.5 text-gray-400 hover:text-indigo-400 transition"
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center gap-1.5 text-gray-400 hover:text-indigo-400 transition"
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{post.comments}</span>
                </button>
                <button
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center gap-1.5 text-gray-400 hover:text-indigo-400 transition"
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  <Share2 className="w-4 h-4" />
                  <span className="text-sm">Share</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}