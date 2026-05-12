import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../api/posts.js';
import PostCard from '../components/PostCard.jsx';

export default function PostListPage() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState('loading');

  const loadPosts = useCallback(async () => {
    setStatus('loading');

    try {
      const data = await getPosts();
      setPosts(data);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  return (
    <section className="feed">
      <header className="feed__toolbar">
        <h1 className="feed__title">Публикации</h1>
        <Link className="button button--primary" to="/posts/new">
          Создать пост
        </Link>
      </header>

      {status === 'loading' && <div className="state">Загрузка...</div>}

      {status === 'error' && (
        <div className="state state--error">
          <p>Не удалось загрузить посты.</p>
          <button className="button" type="button" onClick={loadPosts}>
            Повторить
          </button>
        </div>
      )}

      {status === 'success' && posts.length === 0 && (
        <div className="state">Пока нет ни одного поста.</div>
      )}

      {status === 'success' && posts.length > 0 && (
        <div className="post-list">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}
