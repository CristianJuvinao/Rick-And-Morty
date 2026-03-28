// src/molecules/SearchBar/SearchBar.jsx
import { useState } from 'react';

export function SearchBar({ value, onChange, placeholder = 'Buscar personaje...' }) {
  return (
    <div className="search-bar">
      <span className="search-bar__icon">🔍</span>
      <input
        type="text"
        className="search-bar__input"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      {value && (
        <button className="search-bar__clear" onClick={() => onChange('')}>✕</button>
      )}
    </div>
  );
}

export function FilterChips({ options, value, onChange }) {
  return (
    <div className="filter-chips">
      {options.map(opt => (
        <button
          key={opt.value}
          className={`filter-chip ${value === opt.value ? 'active' : ''}`}
          onClick={() => onChange(value === opt.value ? '' : opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
