import { useState } from 'react';
import IconBrowser from './components/IconBrowser';
import AnimationPlayground from './components/AnimationPlayground';
import CodePlayground from './components/CodePlayground';
import './App.css';

function App() {
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [activeView, setActiveView] = useState('animation'); // 'animation' or 'code'

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>
            <span className="logo-icon">✨</span>
            Icon Animator
          </h1>
          <p className="tagline">Create whimsical animations with React Icons</p>
        </div>

        <div className="view-switcher">
          <button
            className={`view-btn ${activeView === 'animation' ? 'active' : ''}`}
            onClick={() => setActiveView('animation')}
          >
            <span className="view-icon">🎨</span>
            Animation
          </button>
          <button
            className={`view-btn ${activeView === 'code' ? 'active' : ''}`}
            onClick={() => setActiveView('code')}
          >
            <span className="view-icon">{'</>'}</span>
            Code Playground
          </button>
        </div>

        <div className="header-links">
          <a
            href="https://react-icons.github.io/react-icons/"
            target="_blank"
            rel="noopener noreferrer"
          >
            React Icons
          </a>
          <a
            href="https://www.framer.com/motion/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Framer Motion
          </a>
        </div>
      </header>

      <main className="app-main">
        {activeView === 'animation' ? (
          <>
            <aside className="sidebar">
              <IconBrowser
                selectedIcon={selectedIcon}
                onSelectIcon={setSelectedIcon}
              />
            </aside>
            <section className="content">
              <AnimationPlayground selectedIcon={selectedIcon} />
            </section>
          </>
        ) : (
          <section className="content full-width">
            <CodePlayground selectedIcon={selectedIcon} />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
