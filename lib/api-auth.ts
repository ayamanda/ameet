const parseCsvEnv = (value?: string): string[] =>
  value
    ?.split(',')
    .map((item) => item.trim())
    .filter(Boolean) ?? [];

export const getAllowedOrigins = () => parseCsvEnv(process.env.ALLOWED_ORIGINS);

export const getApiKeys = () => parseCsvEnv(process.env.EXTERNAL_API_KEYS);

export const buildCorsHeaders = (origin?: string) => {
  const headers: HeadersInit = {
    'Access-Control-Allow-Methods': 'POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-api-key',
    'Access-Control-Max-Age': '86400',
  };

  if (origin) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers.Vary = 'Origin';
  }

  return headers;
};

export const isAllowedOrigin = (origin: string | null, allowedOrigins: string[]) => {
  if (!origin) return true;
  return allowedOrigins.includes(origin);
};
