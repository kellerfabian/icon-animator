import { useState, useMemo } from 'react';
import { iconLibraries, getAllIcons } from '../data/icons';
import './IconBrowser.css';

function IconBrowser({ selectedIcon, onSelectIcon }) {
  const [search, setSearch] = useState('');
  const [selectedLibrary, setSelectedLibrary] = useState('all');

  const allIcons = useMemo(() => getAllIcons(), []);

  const filteredIcons = useMemo(() => {
    return allIcons.filter(icon => {
      const matchesSearch = icon.name.toLowerCase().includes(search.toLowerCase()) ||
                           icon.fullName.toLowerCase().includes(search.toLowerCase());
      const matchesLibrary = selectedLibrary === 'all' || icon.library === selectedLibrary;
      return matchesSearch && matchesLibrary;
    });
  }, [allIcons, search, selectedLibrary]);

  return (
    <div className="icon-browser">
      <div className="browser-header">
        <h2>Icon Browser</h2>
        <p className="icon-count">{filteredIcons.length} icons</p>
      </div>

      <div className="browser-filters">
        <input
          type="text"
          placeholder="Search icons..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <select
          value={selectedLibrary}
          onChange={(e) => setSelectedLibrary(e.target.value)}
          className="library-select"
        >
          <option value="all">All Libraries</option>
          {Object.keys(iconLibraries).map(library => (
            <option key={library} value={library}>{library}</option>
          ))}
        </select>
      </div>

      <div className="icons-grid">
        {filteredIcons.map((icon) => {
          const IconComponent = icon.component;
          const isSelected = selectedIcon?.fullName === icon.fullName;

          return (
            <button
              key={icon.fullName}
              className={`icon-item ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectIcon(icon)}
              title={`${icon.fullName} (${icon.library})`}
            >
              <IconComponent className="icon-preview" />
              <span className="icon-name">{icon.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default IconBrowser;
