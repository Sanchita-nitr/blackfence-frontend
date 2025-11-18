/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import axios from 'axios';

export function normalizeApiError(err) {
  if (isIError(err)) {
    const { status = 0, message = 'Unknown API error', timestamp, ...rest } = err;
    return { status, message, ...rest, timestamp: new Date().toISOString() };
  }

  if (axios.isAxiosError(err)) {
    return normalizeAxiosError(err);
  }

  if (isAbortError(err)) {
    return {
      status: 0,
      message: 'Request was canceled',
      kind: 'canceled',
      timestamp: new Date().toISOString(),
    };
  }

  if (err instanceof Error) {
    return {
      status: 0,
      message: err.message || 'Unknown error',
      kind: 'unknown',
      timestamp: new Date().toISOString(),
    };
  }

  if (typeof err === 'string') {
    return {
      status: 0,
      message: err,
      kind: 'unknown',
      timestamp: new Date().toISOString(),
    };
  }

  return {
    status: 0,
    message: 'Unknown API error',
    kind: 'unknown',
    timestamp: new Date().toISOString(),
  };
}

function normalizeAxiosError(ax) {
  const status = ax.response?.status ?? 0;

  const isCanceled =
    axios.isCancel(ax) ||
    ax?.code === 'ERR_CANCELED' ||
    ax?.name === 'CanceledError';

  const isTimeout =
    ax.code === 'ECONNABORTED' ||
    (ax.message ? ax.message.toLowerCase().includes('timeout') : false);

  const kind = isCanceled
    ? 'canceled'
    : isTimeout
    ? 'timeout'
    : ax?.response
    ? 'http'
    : 'network';

  const data = ax.response?.data;
  const serverError = data && typeof data === 'object' ? data.error ?? data : undefined;

  const fieldErrors = extractFieldErrors(data);
  const isValidation = !!fieldErrors && Object.keys(fieldErrors).length > 0;

  const message =
    (isValidation && (serverError?.message || 'Validation failed')) ||
    serverError?.message ||
    (typeof data?.error === 'string' ? data.error : undefined) ||
    ax.message ||
    'Request failed';

  const retryAfterMs = parseRetryAfter(
    ax.response?.headers?.['retry-after'] ?? ax.response?.headers?.['Retry-After']
  );

  const requestId =
    ax.response?.headers?.['x-request-id'] ??
    ax.response?.headers?.['x-requestid'] ??
    ax.response?.headers?.['x-correlation-id'] ??
    serverError?.requestId ??
    serverError?.traceId ??
    serverError?.correlationId ??
    serverError?.trace_id;

  const code =
    serverError?.code ??
    ax.code ??
    (typeof data?.error === 'object' ? data.error?.code : undefined);

  const details = {
    url: ax.config?.url,
    baseURL: ax.config?.baseURL,
    method: ax.config?.method?.toUpperCase(),
    statusText: ax.response?.statusText,
  };

  return {
    status,
    message,
    kind: isValidation ? 'validation' : kind,
    code,
    requestId,
    retryAfterMs,
    fieldErrors,
    details,
    timestamp: new Date().toISOString(),
  };
}

function extractFieldErrors(data) {
  if (!data) return;

  if (isPlainObject(data?.error?.fieldErrors))
    return data.error.fieldErrors;

  if (isPlainObject(data?.errors)) return data.errors;

  if (Array.isArray(data?.validationErrors)) {
    const out = {};
    for (const e of data.validationErrors) {
      if (e && typeof e.field === 'string' && typeof e.message === 'string')
        out[e.field] = e.message;
    }
    if (Object.keys(out).length) return out;
  }

  if (Array.isArray(data?.errors)) {
    const out = {};
    for (const e of data.errors) {
      if (e && typeof e.field === 'string' && typeof e.message === 'string')
        out[e.field] = e.message;
    }
    if (Object.keys(out).length) return out;
  }

  return;
}

function parseRetryAfter(h) {
  if (!h) return;
  const seconds = Number(h);
  if (Number.isFinite(seconds)) return Math.max(0, Math.round(seconds * 1000));
  const ts = Date.parse(h);
  if (!Number.isNaN(ts)) return Math.max(0, ts - Date.now());
}

function isPlainObject(x) {
  return !!x && typeof x === 'object' && x.constructor === Object;
}

function isIError(x) {
  return !!x && typeof x === 'object' && 'status' in x && 'message' in x;
}

function isAbortError(err) {
  return err instanceof DOMException && err.name === 'AbortError';
}
