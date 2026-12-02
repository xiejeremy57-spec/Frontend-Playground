import './Navbar.css'
import greptileLogo from '../../assets/logos/greptile.svg'
function Navbar(){
    return(
        <header className="site-header">
        <nav className="container navbar" aria-label="Main navigation">

          {/* 第一个盒子：Logo */}
          <a className="navbar-brand" href="/">
  <img
    className="brand-icon"
    src={greptileLogo}
    alt=""
  />
  <span className="brand-name">greptile</span>
</a>

          {/* 第二个盒子：导航列表 */}
          <ul className="navbar-links">
            <li><a href="#product">Product</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#docs">Docs</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>

          {/* 第三个盒子：操作按钮 */}
          <div className="navbar-actions">
            <a className="login-link" href="#login">
              Log in
            </a>

            <a className="get-started-button" href="#get-started">
              Get started
            </a>
          </div>

        </nav>
      </header>
    )
}
export default Navbar