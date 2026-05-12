import { Link } from 'react-router-dom';
import UserStub from './UserStub.jsx';
import { formatDate } from '../utils/formatDate.js';

export default function PostCard({ post }) {
  return (
    <Link className="post-card post-card--link" to={`/posts/${post.id}`}>
      <UserStub />
      <p className="post-card__content">{post.content}</p>
      <time className="post-card__date" dateTime={new Date(post.created).toISOString()}>
        {formatDate(post.created)}
      </time>
    </Link>
  );
}
