import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { deletePost, getPost, updatePost } from '../api/posts.js';
import PostForm from '../components/PostForm.jsx';
import UserStub from '../components/UserStub.jsx';
import { formatDate } from '../utils/formatDate.js';
import NotFoundPage from './NotFoundPage.jsx';

export default function PostViewPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState('loading');
  const [mode, setMode] = useState('view');
  const [actionError, setActionError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const isValidPostId = /^\d+$/.test(postId);

  const loadPost = useCallback(async () => {
    if (!isValidPostId) {
      setStatus('not-found');
      return;
    }

    setStatus('loading');
    setActionError('');

    try {
      const data = await getPost(postId);

      if (!data) {
        setStatus('not-found');
        return;
      }

      setPost(data);
      setStatus('success');
      setMode('view');
    } catch {
      setStatus('error');
    }
  }, [isValidPostId, postId]);

  useEffect(() => {
    loadPost();
  }, [loadPost]);

  const handleDelete = async () => {
    setIsProcessing(true);
    setActionError('');

    try {
      await deletePost(postId);
      navigate('/');
    } catch {
      setActionError('Не удалось удалить пост.');
      setIsProcessing(false);
    }
  };

  const handleUpdate = async (content) => {
    setIsProcessing(true);
    setActionError('');

    try {
      await updatePost(postId, content);
      setPost((currentPost) => ({
        ...currentPost,
        content,
      }));
      setMode('view');
    } catch {
      setActionError('Не удалось сохранить пост.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (status === 'loading') {
    return <div className="state">Загрузка...</div>;
  }

  if (status === 'error') {
    return (
      <div className="state state--error">
        <p>Не удалось загрузить пост.</p>
        <button className="button" type="button" onClick={loadPost}>
          Повторить
        </button>
      </div>
    );
  }

  if (status === 'not-found') {
    return <NotFoundPage />;
  }

  if (mode === 'edit') {
    return (
      <section className="page-panel">
        <PostForm
          title="Редактировать пост"
          initialContent={post.content}
          submitLabel="Сохранить"
          onSubmit={handleUpdate}
          onCancel={() => {
            setMode('view');
            setActionError('');
          }}
          isSubmitting={isProcessing}
        />
        {actionError && <p className="form-error">{actionError}</p>}
      </section>
    );
  }

  return (
    <article className="post-view">
      <UserStub />
      <p className="post-view__content">{post.content}</p>
      <time className="post-view__date" dateTime={new Date(post.created).toISOString()}>
        {formatDate(post.created)}
      </time>
      {actionError && <p className="form-error">{actionError}</p>}
      <div className="post-view__actions">
        <button
          className="button"
          type="button"
          onClick={() => setMode('edit')}
          disabled={isProcessing}
        >
          Редактировать
        </button>
        <button
          className="button button--danger"
          type="button"
          onClick={handleDelete}
          disabled={isProcessing}
        >
          {isProcessing ? 'Удаление...' : 'Удалить'}
        </button>
      </div>
    </article>
  );
}
