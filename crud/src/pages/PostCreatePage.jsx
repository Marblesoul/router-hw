import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../api/posts.js';
import PostForm from '../components/PostForm.jsx';

export default function PostCreatePage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (content) => {
    setIsSubmitting(true);
    setError('');

    try {
      await createPost(content);
      navigate('/');
    } catch {
      setError('Не удалось опубликовать пост.');
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page-panel">
      <PostForm
        title="Создать пост"
        submitLabel="Опубликовать"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
        isSubmitting={isSubmitting}
      />
      {error && <p className="form-error">{error}</p>}
    </section>
  );
}
