import './Showcase.css'

const sourceFiles = ['auth.ts', 'user.ts', 'config.ts', 'database.ts']
const rootFiles = ['package.json', 'README.md']
const codeLines = [
  'async function authenticate(req) {',
  '  const token = req.headers.token;',
  '',
  '  const user = await verify(token);',
  '  return user.id;',
  '}',
  '',
  '',
  '',
  '',
]

function Showcase() {
  return (
    <section className="showcase-section">
      <div className="container">
        <div className="showcase-window">
          {/* 顶部工具栏 */}
          <div className="window-toolbar">
            <div className="window-controls">
              <span className="window-dot dot-red"></span>
              <span className="window-dot dot-yellow"></span>
              <span className="window-dot dot-green"></span>
            </div>
            <div className="window-address">
              github.com / acme / backend
            </div>
          </div>

          {/* 窗口主体 */}
          <div className="window-body">
            {/* 左侧文件列表 */}
            <aside className="editor-sidebar">
              <h2 className="sidebar-title">EXPLORER</h2>
              <ul className="file-list">
                <li>
                  <div className="folder-row">
                    <span>⌄</span>
                    <span>src</span>
                  </div>
                  <ul className="folder-files">
                    {sourceFiles.map((file) => (
                      <li
                        key={file}
                        className={`file-row ${file === 'auth.ts' ? 'file-active' : ''}`}
                      >
                        <span className="file-icon">TS</span>
                        <span className="file-name">{file}</span>
                      </li>
                    ))}
                  </ul>
                </li>
                {rootFiles.map((file) => (
                  <li className="file-row" key={file}>
                    <span className="file-icon">
                      {file.endsWith('.json') ? '{}' : '≡'}
                    </span>
                    <span className="file-name">{file}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {/* 右侧编辑器 */}
            <div className="editor-main">
              <div className="editor-tab">auth.ts</div>
              <div className="editor-body">
                {/* 底层代码列表 */}
                <ol className="code-lines">
                  {codeLines.map((line, index) => (
                    <li
                      key={index}
                      className={`code-row ${index === 4 ? 'code-row-error' : ''}`}
                    >
                      <span className="line-number">{index + 1}</span>
                      <code
                        className={`code-text ${index === 0 || index === 5 ? 'code-keyword' : ''}`}
                      >
                        {line}
                      </code>
                    </li>
                  ))}
                </ol>

                {/* 上层 AI 审查卡片 */}
                <article className="review-card">
                  <header className="review-header">
                    <div className="review-brand">
                      <span className="review-brand-icon">G</span>
                      <div className="review-brand-info">
                        <strong>greptile</strong>
                        <span>AI Code Review</span>
                      </div>
                    </div>
                    <span className="review-badge">Potential bug</span>
                  </header>
                  <div className="review-content">
                    <h3 className="review-title">Possible null reference</h3>
                    <p className="review-description">
                      The verify() function may return null
                      when the token is invalid. Add a guard
                      before accessing user.id.
                    </p>
                    <pre className="review-suggestion">
                      <code>
                        <span className="suggestion-added">
                          + if (!user) throw new AuthError();
                        </span>
                        {'\n  return user.id;'}
                      </code>
                    </pre>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Showcase
