import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import * as prettier from 'prettier/standalone';
import prettierPluginBabel from 'prettier/plugins/babel';
import prettierPluginEstree from 'prettier/plugins/estree';
import prettierPluginHtml from 'prettier/plugins/html';
import prettierPluginCss from 'prettier/plugins/postcss';
import './CodePlayground.css';

const defaultHTML = `<div class="container">
  <button class="animated-btn">
    <svg class="icon" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
    <span>Hover me!</span>
  </button>
</div>`;

const defaultCSS = `.container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  background: linear-gradient(135deg, #1e1e2e 0%, #181825 100%);
}

.animated-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 32px;
  border: 2px solid #89b4fa;
  border-radius: 12px;
  background: transparent;
  color: #cdd6f4;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.animated-btn:hover {
  background: rgba(137, 180, 250, 0.1);
  transform: scale(1.05);
  box-shadow: 0 0 30px rgba(137, 180, 250, 0.3);
}

.icon {
  width: 24px;
  height: 24px;
  color: #f38ba8;
  transition: transform 0.3s ease;
}

.animated-btn:hover .icon {
  transform: scale(1.2);
  animation: pulse 0.6s ease infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1.2); }
  50% { transform: scale(1.4); }
}`;

const defaultJS = `// Get the button element
const btn = document.querySelector('.animated-btn');
const icon = document.querySelector('.icon');

// Add click animation
btn.addEventListener('click', () => {
  // Log to console
  console.log('Button clicked!');

  // Create burst effect
  for (let i = 0; i < 8; i++) {
    createParticle(btn);
  }
});

function createParticle(parent) {
  const particle = document.createElement('div');
  particle.style.cssText = \`
    position: absolute;
    width: 8px;
    height: 8px;
    background: #f38ba8;
    border-radius: 50%;
    pointer-events: none;
    animation: particle 0.6s ease forwards;
  \`;

  const angle = Math.random() * Math.PI * 2;
  const distance = 50 + Math.random() * 50;
  particle.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
  particle.style.setProperty('--ty', Math.sin(angle) * distance + 'px');

  parent.style.position = 'relative';
  parent.appendChild(particle);

  setTimeout(() => particle.remove(), 600);
}

// Add particle animation to document
const style = document.createElement('style');
style.textContent = \`
  @keyframes particle {
    0% { transform: translate(0, 0) scale(1); opacity: 1; }
    100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
  }
\`;
document.head.appendChild(style);

console.log('Animation playground ready!');`;

function CodePlayground({ selectedIcon }) {
  const [activeTab, setActiveTab] = useState('html');
  const [html, setHtml] = useState(defaultHTML);
  const [css, setCss] = useState(defaultCSS);
  const [js, setJs] = useState(defaultJS);
  const [consoleLogs, setConsoleLogs] = useState([]);
  const [isConsoleOpen, setIsConsoleOpen] = useState(true);
  const [previewKey, setPreviewKey] = useState(0);
  const [srcDoc, setSrcDoc] = useState('');
  const [isFormatting, setIsFormatting] = useState(false);

  // Format code using Prettier
  const formatCode = async () => {
    setIsFormatting(true);
    try {
      const options = {
        printWidth: 80,
        tabWidth: 2,
        useTabs: false,
        semi: true,
        singleQuote: true,
      };

      // Format HTML
      const formattedHtml = await prettier.format(html, {
        ...options,
        parser: 'html',
        plugins: [prettierPluginHtml],
      });
      setHtml(formattedHtml.trim());

      // Format CSS
      const formattedCss = await prettier.format(css, {
        ...options,
        parser: 'css',
        plugins: [prettierPluginCss],
      });
      setCss(formattedCss.trim());

      // Format JS
      const formattedJs = await prettier.format(js, {
        ...options,
        parser: 'babel',
        plugins: [prettierPluginBabel, prettierPluginEstree],
      });
      setJs(formattedJs.trim());

      setConsoleLogs(prev => [...prev, {
        method: 'info',
        message: 'Code formatted successfully!',
        time: new Date()
      }]);
    } catch (error) {
      setConsoleLogs(prev => [...prev, {
        method: 'error',
        message: `Format error: ${error.message}`,
        time: new Date()
      }]);
    }
    setIsFormatting(false);
  };

  // Format only the current tab
  const formatCurrentTab = async () => {
    setIsFormatting(true);
    try {
      const options = {
        printWidth: 80,
        tabWidth: 2,
        useTabs: false,
        semi: true,
        singleQuote: true,
      };

      switch (activeTab) {
        case 'html': {
          const formatted = await prettier.format(html, {
            ...options,
            parser: 'html',
            plugins: [prettierPluginHtml],
          });
          setHtml(formatted.trim());
          break;
        }
        case 'css': {
          const formatted = await prettier.format(css, {
            ...options,
            parser: 'css',
            plugins: [prettierPluginCss],
          });
          setCss(formatted.trim());
          break;
        }
        case 'js': {
          const formatted = await prettier.format(js, {
            ...options,
            parser: 'babel',
            plugins: [prettierPluginBabel, prettierPluginEstree],
          });
          setJs(formatted.trim());
          break;
        }
      }

      setConsoleLogs(prev => [...prev, {
        method: 'info',
        message: `${activeTab.toUpperCase()} formatted successfully!`,
        time: new Date()
      }]);
    } catch (error) {
      setConsoleLogs(prev => [...prev, {
        method: 'error',
        message: `Format error: ${error.message}`,
        time: new Date()
      }]);
    }
    setIsFormatting(false);
  };

  // Generate preview HTML
  const generatePreview = useCallback(() => {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Inter', -apple-system, sans-serif;
      background: #1e1e2e;
      color: #cdd6f4;
      min-height: 100vh;
    }
    ${css}
  </style>
</head>
<body>
  ${html}
  <script>
    // Override console methods to send to parent
    const originalConsole = { ...console };
    ['log', 'error', 'warn', 'info'].forEach(method => {
      console[method] = (...args) => {
        originalConsole[method](...args);
        window.parent.postMessage({
          type: 'console',
          method,
          args: args.map(arg => {
            try {
              if (arg instanceof Error) return arg.message;
              if (typeof arg === 'object') return JSON.stringify(arg, null, 2);
              return String(arg);
            } catch {
              return String(arg);
            }
          })
        }, '*');
      };
    });

    // Catch errors
    window.onerror = (msg, url, line, col, error) => {
      window.parent.postMessage({
        type: 'console',
        method: 'error',
        args: ['Error: ' + msg + ' (line ' + line + ')']
      }, '*');
      return true;
    };

    // Run user script
    try {
      ${js}
    } catch (e) {
      console.error(e.message);
    }
  <\/script>
</body>
</html>`;
  }, [html, css, js]);

  // Listen for console messages from iframe
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type === 'console') {
        const { method, args } = event.data;
        setConsoleLogs(prev => [...prev, { method, message: args.join(' '), time: new Date() }]);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Update preview when code changes (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      setSrcDoc(generatePreview());
    }, 500);

    return () => clearTimeout(timer);
  }, [generatePreview]);

  // Initial preview
  useEffect(() => {
    setSrcDoc(generatePreview());
  }, []);

  const clearConsole = () => setConsoleLogs([]);

  const runCode = () => {
    setConsoleLogs([]);
    setPreviewKey(prev => prev + 1);
    setSrcDoc(generatePreview());
  };

  const tabs = [
    { id: 'html', label: 'HTML', icon: '</>' },
    { id: 'css', label: 'CSS', icon: '#' },
    { id: 'js', label: 'JavaScript', icon: 'JS' },
  ];

  const getCode = () => {
    switch (activeTab) {
      case 'html': return html;
      case 'css': return css;
      case 'js': return js;
      default: return '';
    }
  };

  const setCode = (value) => {
    switch (activeTab) {
      case 'html': setHtml(value); break;
      case 'css': setCss(value); break;
      case 'js': setJs(value); break;
    }
  };

  // Handle keyboard shortcut for formatting
  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'f') {
      e.preventDefault();
      formatCurrentTab();
    }
  };

  return (
    <div className="code-playground">
      <div className="playground-layout">
        {/* Editor Panel */}
        <div className="editor-panel">
          <div className="editor-header">
            <div className="editor-tabs">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`editor-tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="tab-icon">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="editor-actions">
              <button
                className="format-btn"
                onClick={formatCurrentTab}
                disabled={isFormatting}
                title="Format current file (Ctrl+Shift+F)"
              >
                {isFormatting ? '...' : '{ }'}
              </button>
              <button
                className="format-all-btn"
                onClick={formatCode}
                disabled={isFormatting}
                title="Format all files"
              >
                Format All
              </button>
              <button className="run-btn" onClick={runCode}>
                ▶ Run
              </button>
            </div>
          </div>

          <div className="editor-content">
            <textarea
              className={`code-editor ${activeTab}`}
              value={getCode()}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              placeholder={`Enter ${activeTab.toUpperCase()} code here...`}
            />
          </div>
        </div>

        {/* Preview Panel */}
        <div className="preview-panel">
          <div className="preview-header">
            <h3>Result</h3>
            <div className="preview-actions">
              <button
                className={`console-toggle ${isConsoleOpen ? 'active' : ''}`}
                onClick={() => setIsConsoleOpen(!isConsoleOpen)}
              >
                Console {consoleLogs.length > 0 && `(${consoleLogs.length})`}
              </button>
            </div>
          </div>

          <div className="preview-content">
            <iframe
              key={previewKey}
              className="preview-iframe"
              title="Preview"
              srcDoc={srcDoc}
              sandbox="allow-scripts"
            />
          </div>

          {/* Console Panel */}
          {isConsoleOpen && (
            <motion.div
              className="console-panel"
              initial={{ height: 0 }}
              animate={{ height: 150 }}
              exit={{ height: 0 }}
            >
              <div className="console-header">
                <span>Console</span>
                <button className="clear-console" onClick={clearConsole}>
                  Clear
                </button>
              </div>
              <div className="console-content">
                {consoleLogs.length === 0 ? (
                  <div className="console-empty">No console output yet</div>
                ) : (
                  consoleLogs.map((log, i) => (
                    <div key={i} className={`console-log ${log.method}`}>
                      <span className="log-icon">
                        {log.method === 'error' ? '✕' : log.method === 'warn' ? '⚠' : log.method === 'info' ? 'ℹ' : '›'}
                      </span>
                      <span className="log-message">{log.message}</span>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CodePlayground;
