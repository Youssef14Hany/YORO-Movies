import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="favorites-page">
      <div className="empty-favorites">
        <span>🎞️</span>
        <h2>404 — Scene Not Found</h2>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="primary-btn">Back to Home</Link>
      </div>
    </main>
  );
}

export default NotFound;
