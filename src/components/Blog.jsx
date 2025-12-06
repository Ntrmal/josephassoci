import { useEffect, useState } from 'react';
import '../styles/blog.css';

import { auth, db } from '../firebase';
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  sendPasswordResetEmail,
} from 'firebase/auth';
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';

function Blog() {
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);

  const [user, setUser] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });

  const [postForm, setPostForm] = useState({
    title: '',
    content: '',
  });

  const [savingPost, setSavingPost] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Track Auth
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser || null);
    });
    return () => unsub();
  }, []);

  // Load posts once
  useEffect(() => {
    refreshPosts();
  }, []);

  const refreshPosts = async () => {
    setLoadingPosts(true);
    const postsRef = collection(db, 'posts');
    const q = query(postsRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);

    const docs = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setPosts(docs);
    setLoadingPosts(false);
  };

  // ==== LOGIN ====
  const handleLoginChange = (e) => {
    setLoginForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, loginForm.email, loginForm.password);
      setLoginForm({ email: '', password: '' });
    } catch (err) {
      alert('Login failed. Check credentials.');
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setEditingId(null);
    setPostForm({ title: '', content: '' });
  };

  const handleResetPassword = async () => {
    if (!loginForm.email) {
      return alert('Enter your email in login form first.');
    }
    try {
      await sendPasswordResetEmail(auth, loginForm.email);
      alert('Reset link sent to email');
    } catch {
      alert('Could not send reset link');
    }
  };

  // ==== POST EDITOR ====
  const handlePostFormChange = (e) => {
    setPostForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!postForm.title.trim() || !postForm.content.trim()) return;

    try {
      setSavingPost(true);

      if (editingId) {
        await updateDoc(doc(db, 'posts', editingId), {
          title: postForm.title.trim(),
          content: postForm.content.trim(),
        });
      } else {
        await addDoc(collection(db, 'posts'), {
          title: postForm.title.trim(),
          content: postForm.content.trim(),
          author: user?.email || 'Josephs Associate',
          createdAt: serverTimestamp(),
        });
      }

      setPostForm({ title: '', content: '' });
      setEditingId(null);
      await refreshPosts();
    } catch {
      alert('Could not save post');
    } finally {
      setSavingPost(false);
    }
  };

  const handleEditPost = (post) => {
    setEditingId(post.id);
    setPostForm({ title: post.title || '', content: post.content || '' });
    setAdminOpen(true);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setPostForm({ title: '', content: '' });
  };

  const handleDeletePost = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    await deleteDoc(doc(db, 'posts', id));
    await refreshPosts();
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const d = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return d.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="section section-light blog-page">
      {/* Public blog title */}
      <div className="blog-public-header">
        <h2>Blog & Updates</h2>
        <p>Insights and financial tips from Josephs Associate.</p>
      </div>

      {/* Staff button (top-right, below navbar) */}
      <button
        className="staff-toggle"
        onClick={() => setAdminOpen(true)}
      >
        Staff
      </button>

      {/* Blog posts */}
      <div className="blog-list">
        {loadingPosts ? (
          <p className="blog-empty">Loading posts...</p>
        ) : posts.length === 0 ? (
          <p className="blog-empty">No posts yet. Please check back soon.</p>
        ) : (
          posts.map((post) => (
            <article key={post.id} className="blog-post card">
              <h3>{post.title}</h3>
              <div className="blog-meta">
                <span>{post.author}</span>
                <span>•</span>
                <span>{formatDate(post.createdAt)}</span>
              </div>
              <p className="blog-content">{post.content}</p>

              {user && (
                <div className="blog-post-actions">
                  <button
                    className="btn-link small"
                    onClick={() => handleEditPost(post)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-link small danger"
                    onClick={() => handleDeletePost(post.id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </article>
          ))
        )}
      </div>

      {/* Backdrop when staff panel open */}
      {adminOpen && (
        <div
          className="blog-admin-backdrop"
          onClick={() => setAdminOpen(false)}
        />
      )}

      {/* Staff side panel */}
      <div className={adminOpen ? 'blog-admin-panel admin-open' : 'blog-admin-panel'}>
        <div className="blog-admin-inner">
          <div className="blog-admin-header">
            <h3>Staff Panel</h3>
            <button
              className="admin-close-btn"
              onClick={() => setAdminOpen(false)}
            >
              ✕
            </button>
          </div>

          {/* If not logged in → show login */}
          {!user ? (
            <>
              <form className="employee-login-vertical" onSubmit={handleLogin}>
                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    value={loginForm.email}
                    onChange={handleLoginChange}
                    required
                  />
                </label>
                <label>
                  Password
                  <input
                    type="password"
                    name="password"
                    value={loginForm.password}
                    onChange={handleLoginChange}
                    required
                  />
                </label>
                <button className="btn-primary btn-small full-width">
                  Login
                </button>
              </form>
              <button
                className="btn-link reset-link"
                type="button"
                onClick={handleResetPassword}
              >
                Forgot password?
              </button>
            </>
          ) : (
            <>
              {/* Status row */}
              <div className="employee-status-panel">
                <span className="badge-employee">
                  Logged in as {user.email}
                </span>
                <button className="btn-link" onClick={handleLogout}>
                  Logout
                </button>
              </div>

              {/* Editor block */}
              <div className="blog-editor-panel">
                <h4>{editingId ? 'Edit post' : 'Write a new post'}</h4>
                <form onSubmit={handlePublish}>
                  <label>
                    Title
                    <input
                      name="title"
                      value={postForm.title}
                      onChange={handlePostFormChange}
                      required
                    />
                  </label>
                  <label>
                    Content
                    <textarea
                      name="content"
                      rows={5}
                      value={postForm.content}
                      onChange={handlePostFormChange}
                      required
                    />
                  </label>

                  <div className="editor-buttons">
                    <button
                      className="btn-primary btn-small full-width"
                      disabled={savingPost}
                    >
                      {savingPost
                        ? 'Saving...'
                        : editingId
                        ? 'Update Post'
                        : 'Publish Post'}
                    </button>
                    {editingId && (
                      <button
                        type="button"
                        className="btn-link small"
                        onClick={handleCancelEdit}
                      >
                        Cancel edit
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Blog;
