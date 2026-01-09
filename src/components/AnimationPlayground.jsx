import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { animationPresets, getAnimationsByCategory, easeOptions } from '../data/animations';
import './AnimationPlayground.css';

function AnimationPlayground({ selectedIcon }) {
  const [selectedAnimation, setSelectedAnimation] = useState('bounce');
  const [customSettings, setCustomSettings] = useState({
    duration: 1,
    delay: 0,
    repeat: -1, // Infinity
    ease: 'easeInOut',
  });
  const [iconColor, setIconColor] = useState('#89b4fa');
  const [iconSize, setIconSize] = useState(80);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showCode, setShowCode] = useState(false);

  const animationsByCategory = useMemo(() => getAnimationsByCategory(), []);
  const currentAnimation = animationPresets[selectedAnimation];

  const modifiedAnimation = useMemo(() => {
    if (!currentAnimation) return null;

    return {
      animate: currentAnimation.animate,
      transition: {
        ...currentAnimation.transition,
        duration: customSettings.duration,
        delay: customSettings.delay,
        repeat: customSettings.repeat === -1 ? Infinity : customSettings.repeat,
        ease: customSettings.ease,
      },
    };
  }, [currentAnimation, customSettings]);

  const generateCode = () => {
    if (!selectedIcon || !currentAnimation) return '';

    const iconImport = `import { ${selectedIcon.component.name} } from 'react-icons/${selectedIcon.prefix}';`;
    const animateObj = JSON.stringify(currentAnimation.animate, null, 2);
    const transitionObj = JSON.stringify({
      ...currentAnimation.transition,
      duration: customSettings.duration,
      delay: customSettings.delay,
      repeat: customSettings.repeat === -1 ? 'Infinity' : customSettings.repeat,
      ease: customSettings.ease,
    }, null, 2).replace('"Infinity"', 'Infinity');

    return `import { motion } from 'framer-motion';
${iconImport}

function AnimatedIcon() {
  return (
    <motion.div
      animate={${animateObj.replace(/\n/g, '\n      ')}}
      transition={${transitionObj.replace(/\n/g, '\n      ')}}
      style={{ color: '${iconColor}', fontSize: '${iconSize}px' }}
    >
      <${selectedIcon.component.name} />
    </motion.div>
  );
}`;
  };

  const IconComponent = selectedIcon?.component;

  return (
    <div className="animation-playground">
      <div className="playground-main">
        <div className="preview-section">
          <div className="preview-header">
            <h2>Preview</h2>
            <div className="preview-controls">
              <button
                className={`control-btn ${isPlaying ? 'active' : ''}`}
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? '⏸ Pause' : '▶ Play'}
              </button>
              <button
                className={`control-btn ${showCode ? 'active' : ''}`}
                onClick={() => setShowCode(!showCode)}
              >
                {'</>'} Code
              </button>
            </div>
          </div>

          <div className="preview-area">
            {selectedIcon && IconComponent ? (
              <motion.div
                key={`${selectedIcon.fullName}-${selectedAnimation}-${isPlaying}`}
                className="animated-icon-wrapper"
                {...(isPlaying ? modifiedAnimation : {})}
                style={{ color: iconColor, fontSize: `${iconSize}px` }}
              >
                <IconComponent />
              </motion.div>
            ) : (
              <div className="no-icon-selected">
                <span className="placeholder-icon">?</span>
                <p>Select an icon from the browser</p>
              </div>
            )}
          </div>

          {showCode && (
            <div className="code-preview">
              <pre><code>{generateCode()}</code></pre>
              <button
                className="copy-btn"
                onClick={() => navigator.clipboard.writeText(generateCode())}
              >
                Copy
              </button>
            </div>
          )}
        </div>

        <div className="controls-section">
          <div className="control-group">
            <h3>Animation</h3>
            <div className="animation-categories">
              {Object.entries(animationsByCategory).map(([category, animations]) => (
                <div key={category} className="animation-category">
                  <h4>{category}</h4>
                  <div className="animation-buttons">
                    {animations.map((anim) => (
                      <button
                        key={anim.key}
                        className={`anim-btn ${selectedAnimation === anim.key ? 'active' : ''}`}
                        onClick={() => setSelectedAnimation(anim.key)}
                        title={anim.description}
                      >
                        {anim.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="control-group">
            <h3>Customize</h3>

            <div className="control-row">
              <label>Duration</label>
              <input
                type="range"
                min="0.1"
                max="5"
                step="0.1"
                value={customSettings.duration}
                onChange={(e) => setCustomSettings(s => ({ ...s, duration: parseFloat(e.target.value) }))}
              />
              <span className="value">{customSettings.duration}s</span>
            </div>

            <div className="control-row">
              <label>Delay</label>
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                value={customSettings.delay}
                onChange={(e) => setCustomSettings(s => ({ ...s, delay: parseFloat(e.target.value) }))}
              />
              <span className="value">{customSettings.delay}s</span>
            </div>

            <div className="control-row">
              <label>Easing</label>
              <select
                value={customSettings.ease}
                onChange={(e) => setCustomSettings(s => ({ ...s, ease: e.target.value }))}
              >
                {easeOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div className="control-row">
              <label>Repeat</label>
              <select
                value={customSettings.repeat}
                onChange={(e) => setCustomSettings(s => ({ ...s, repeat: parseInt(e.target.value) }))}
              >
                <option value={-1}>Infinite</option>
                <option value={0}>None</option>
                <option value={1}>1x</option>
                <option value={2}>2x</option>
                <option value={3}>3x</option>
                <option value={5}>5x</option>
              </select>
            </div>
          </div>

          <div className="control-group">
            <h3>Style</h3>

            <div className="control-row">
              <label>Color</label>
              <div className="color-picker-row">
                <input
                  type="color"
                  value={iconColor}
                  onChange={(e) => setIconColor(e.target.value)}
                  className="color-picker"
                />
                <div className="color-presets">
                  {['#89b4fa', '#f38ba8', '#a6e3a1', '#fab387', '#f9e2af', '#cba6f7', '#94e2d5', '#f5c2e7'].map(color => (
                    <button
                      key={color}
                      className={`color-preset ${iconColor === color ? 'active' : ''}`}
                      style={{ background: color }}
                      onClick={() => setIconColor(color)}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="control-row">
              <label>Size</label>
              <input
                type="range"
                min="24"
                max="200"
                step="4"
                value={iconSize}
                onChange={(e) => setIconSize(parseInt(e.target.value))}
              />
              <span className="value">{iconSize}px</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnimationPlayground;
