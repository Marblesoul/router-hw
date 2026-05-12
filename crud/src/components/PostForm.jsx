import { useState } from 'react';

export default function PostForm({
  initialContent = '',
  submitLabel,
  title,
  onSubmit,
  onCancel,
  isSubmitting = false,
}) {
  const [content, setContent] = useState(initialContent);
  const canSubmit = content.trim().length > 0 && !isSubmitting;

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    onSubmit(content.trim());
  };

  return (
    <form className="editor" onSubmit={handleSubmit}>
      <div className="editor__header">
        <h1 className="editor__title">{title}</h1>
        <button
          className="icon-button"
          type="button"
          aria-label="Закрыть"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          ×
        </button>
      </div>
      <textarea
        className="editor__textarea"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Что у вас нового?"
        rows="6"
        autoFocus
      />
      <div className="editor__footer">
        <button className="button button--primary" type="submit" disabled={!canSubmit}>
          {isSubmitting ? 'Сохранение...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
