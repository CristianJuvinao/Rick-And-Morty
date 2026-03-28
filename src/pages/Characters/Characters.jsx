// src/pages/Characters/Characters.jsx
import { useState } from 'react';
import { MainLayout } from '../../templates/index.js';
import { CharacterGrid } from '../../organisms/index.js';
import { SearchBar, FilterChips } from '../../molecules/index.js';
import { Spinner } from '../../atoms/index.js';
import { useCharacters } from '../../hooks/useCharacters.js';

// useDebounce inline para no crear otro archivo
import { useEffect, useRef } from 'react';
function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

const STATUS_OPTIONS = [
  { label: '🟢 Vivo', value: 'alive' },
  { label: '💀 Muerto', value: 'dead' },
  { label: '❓ Desconocido', value: 'unknown' },
];

export function Characters() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const debouncedSearch = useDebounce(search, 450);

  const { data, loading, error } = useCharacters({
    page,
    name: debouncedSearch,
    status,
  });

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
  };

  const handleStatus = (val) => {
    setStatus(val);
    setPage(1);
  };

  return (
    <MainLayout>
      <div className="characters-page">
        <div className="characters-page__header">
          <h1 className="characters-page__title">
            Base de datos <span>galáctica</span>
          </h1>
          {data && (
            <p className="characters-page__count">
              {data.info.count} personajes encontrados en el multiverso
            </p>
          )}
        </div>

        <div className="characters-page__controls">
          <SearchBar
            value={search}
            onChange={handleSearch}
            placeholder="Buscar por nombre..."
          />
        </div>

        <div className="characters-page__filters">
          <span className="characters-page__filter-label">Estado:</span>
          <FilterChips
            options={STATUS_OPTIONS}
            value={status}
            onChange={handleStatus}
          />
        </div>

        {loading ? (
          <Spinner center size="lg" />
        ) : error ? (
          <div style={{
            textAlign: 'center',
            padding: '64px',
            color: 'var(--color-plasma)',
            fontFamily: 'var(--font-display)',
          }}>
            ⚠️ Error al cargar datos: {error}
          </div>
        ) : (
          <CharacterGrid
            characters={data?.results}
            info={data?.info}
            page={page}
            onPageChange={setPage}
          />
        )}
      </div>
    </MainLayout>
  );
}
