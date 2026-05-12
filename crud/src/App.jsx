import { Route, Routes } from 'react-router-dom';
import PostCreatePage from './pages/PostCreatePage.jsx';
import PostListPage from './pages/PostListPage.jsx';
import PostViewPage from './pages/PostViewPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <main className="app-shell">
      <Routes>
        <Route path="/" element={<PostListPage />} />
        <Route path="/posts/new" element={<PostCreatePage />} />
        <Route path="/posts/:postId" element={<PostViewPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  );
}
