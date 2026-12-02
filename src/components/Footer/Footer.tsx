import './Footer.css'
import greptileLogo from '../../assets/logos/greptile.svg'
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        {/* 上半部分 */}
        <div className="footer-top">
            
          {/* 第一个盒子：Logo */}
          <a className="navbar-brand" href="/">
            <img
                className="brand-icon"
                src={greptileLogo}
                alt=""
            />
            <span className="brand-name">greptile</span>
          </a>
          <nav aria-label="Footer navigation">
            <ul className="navbar-links">
              <li><a href="#product">Product</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#docs">Docs</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </nav>
        </div>

        {/* 下半部分 */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2026 Greptile. All rights reserved.
          </p>
          <ul className="footer-legal">
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer
