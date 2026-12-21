import { Link } from "react-router-dom";

function BlogPage() {
  return (
    <section className="page">
      <div className="page-back">
        <Link to="/">← Back to home</Link>
      </div>
      <header className="page-header">
        <h1>Blog</h1>
        <p>
          Articles on web development, automation, productivity, and lessons
          learned along the way.
        </p>
      </header>
    </section>
  );
}

export default BlogPage;
