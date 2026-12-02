import './Hero.css'
function Hero(){
    return(<section className="hero-section">
          <div className="container hero-content">

            {/* 顶部标签 */}
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              <span>AI-powered code review →</span>
            </div>

            {/* 主标题 */}
            <h1 className="hero-title">
              <span>The AI code reviewer</span>
              <span className="hero-title-accent">
                that understands your code.
              </span>
            </h1>

            {/* 产品介绍 */}
            <p className="hero-description">
              Catch bugs, ship faster, and review every pull request
              with AI that understands your entire codebase.
            </p>

            {/* 操作按钮 */}
            <div className="hero-actions">
              <a className="hero-primary-button" href="#get-started">
                Get started →
              </a>

              <a className="hero-secondary-button" href="#demo">
                Book a demo
              </a>
            </div>

            {/* 底部提示 */}
            <p className="hero-note">
              No credit card required.
            </p>

          </div>
        </section>)
}
export default Hero