// src/services/rickmortyApi.js
const BASE_URL = 'https://rickandmortyapi.com/api';

export async function getCharacters({ page = 1, name = '', status = '' } = {}) {
  const params = new URLSearchParams({ page });
  if (name) params.set('name', name);
  if (status) params.set('status', status);

  const res = await fetch(`${BASE_URL}/character?${params}`);
  if (res.status === 404) return { results: [], info: { count: 0, pages: 0, next: null, prev: null } };
  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  return res.json();
}

export async function getCharacter(id) {
  const res = await fetch(`${BASE_URL}/character/${id}`);
  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  return res.json();
}

export async function getMultipleCharacters(ids) {
  const res = await fetch(`${BASE_URL}/character/${ids.join(',')}`);
  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  const data = await res.json();
  return Array.isArray(data) ? data : [data];
}

export async function getApiInfo() {
  const res = await fetch(`${BASE_URL}/character`);
  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  const data = await res.json();
  return data.info;
}
