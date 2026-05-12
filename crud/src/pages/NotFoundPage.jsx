import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>Not Found</p>
      <Link className="button" to="/">
        На главную
      </Link>
    </section>
  );
}
