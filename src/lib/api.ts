/**
 * API Helper - Routes all requests to the backend service
 * 
 * Supports three deployment modes:
 * 1. Development (sandbox): Uses Caddy gateway with XTransformPort to forward to backend (port 4000)
 * 2. Vercel deployment: Uses NEXT_PUBLIC_API_URL env variable to point to external backend
 * 3. Self-hosted (VPS): Nginx routes /api/ to backend directly, no port forwarding needed
 */

const BACKEND_PORT = '4000';
const isProduction = process.env.NODE_ENV === 'production';
const backendUrl = process.env.NEXT_PUBLIC_API_URL || '';

export function apiUrl(path: string): string {
  // Mode 2: Vercel deployment with external backend URL
  if (backendUrl) {
    return `${backendUrl}${path}`;
  }

  if (isProduction) {
    // Mode 3: Self-hosted with Nginx proxy (API on same domain)
    return path;
  }

  // Mode 1: Development sandbox with Caddy gateway
  const separator = path.includes('?') ? '&' : '?';
  return `${path}${separator}XTransformPort=${BACKEND_PORT}`;
}

export async function apiFetch(path: string, options?: RequestInit): Promise<Response> {
  const url = apiUrl(path);
  return fetch(url, {
    ...options,
    credentials: 'include',
    ...(options?.body && typeof options.body === 'string' && !options?.headers?.hasOwnProperty('Content-Type')
      ? { headers: { 'Content-Type': 'application/json', ...options.headers as Record<string, string> } }
      : {}),
  });
}

// Upload URL helper (for FormData - don't set Content-Type)
export function apiUploadUrl(path: string): string {
  return apiUrl(path);
}
