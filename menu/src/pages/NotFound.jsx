import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <article className="article not-found">
      <h1 className="article__title">404</h1>
      <p className="article__paragraph">Страница не найдена.</p>
      <Link className="page-link" to="/">
        На главную
      </Link>
    </article>
  );
}
