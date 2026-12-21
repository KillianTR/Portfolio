import { Link } from "react-router-dom";

function StartupPage() {
  return (
    <section className="page">
      <div className="page-back">
        <Link to="/">← Back to home</Link>
      </div>
      <header className="page-header">
        <h1>Startup</h1>
        <p>
          Notes on my digital products, indie experiments, and building software
          from idea to launch.
        </p>
      </header>
    </section>
  );
}

export default StartupPage;
