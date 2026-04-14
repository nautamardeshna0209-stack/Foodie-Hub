const ENV_API_URL = import.meta.env.VITE_API_URL;
let resolvedApiUrl = ENV_API_URL || null;

async function resolveApiUrl() {
  if (resolvedApiUrl) return resolvedApiUrl;

  const cachedPort = localStorage.getItem('foodiehub_api_port');
  const candidatePorts = cachedPort
    ? [Number(cachedPort), 5001, 5002, 5003, 5004, 5005, 5006, 5007, 5008]
    : [5001, 5002, 5003, 5004, 5005, 5006, 5007, 5008];

  for (const port of candidatePorts) {
    if (!port) continue;
    try {
      const health = await fetch(`http://localhost:${port}/test`);
      if (health.ok) {
        localStorage.setItem('foodiehub_api_port', String(port));
        resolvedApiUrl = `http://localhost:${port}/api`;
        return resolvedApiUrl;
      }
    } catch (_error) {
      // Continue probing candidate ports.
    }
  }

  resolvedApiUrl = 'http://localhost:5001/api';
  return resolvedApiUrl;
}

export async function apiFetch(path, options = {}) {
  const baseUrl = await resolveApiUrl();
  const token = localStorage.getItem('foodiehub_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers
    });
  } catch (_error) {
    throw new Error('Cannot connect to backend. Please check server and API URL.');
  }

  const raw = await response.text();
  let data = {};
  if (raw) {
    try {
      data = JSON.parse(raw);
    } catch (_error) {
      data = {};
    }
  }

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
}

export function currency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value || 0);
}
