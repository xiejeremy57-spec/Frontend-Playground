import './Features.css'

function Features() {
  return (
    <section className="features-section">
      <div className="container">
        {/* 上方标题区域 */}
        <div className="features-header">
          <span className="features-label">FEATURES</span>
          <h2 className="features-title">
            Everything you need to ship better code.
          </h2>
          <p className="features-description">
            Powerful code intelligence, built for
            modern engineering teams.
          </p>
        </div>

        {/* 下方网格区域 */}
        <div className="features-grid">
          <article className="feature-card feature-card-wide">A</article>
          <article className="feature-card">B</article>
          <article className="feature-card">C</article>
          <article className="feature-card feature-card-wide">D</article>
        </div>
      </div>
    </section>
  )
}

export default Features
