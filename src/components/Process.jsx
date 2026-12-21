const posts = [
  {
    title: "How I automate repetitive office tasks with Python",
    description: "Small, practical scripts that save hours every week.",
    meta: "4 min read",
  },
  {
    title: "What I learned building my first React portfolio",
    description: "Moving past tutorials and shipping a real project from scratch.",
    meta: "6 min read",
  },
];

function Process() {
  return (
    <section className="section section-alt">
      <div className="section-header">
        <h2>Documenting the process</h2>
        <p>
          I like keeping notes on what I build — what works, what doesn't,
          and what I would do differently next time.
        </p>
      </div>
      <div className="cards-list">
        {posts.map((post) => (
          <article key={post.title} className="card-row">
            <div>
              <h3>{post.title}</h3>
              <p className="card-description">{post.description}</p>
            </div>
            <span className="card-meta">{post.meta}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Process;
