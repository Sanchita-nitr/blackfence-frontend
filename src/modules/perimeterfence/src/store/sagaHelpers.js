import { call, put, delay, race, cancelled } from 'redux-saga/effects';

/** Convert unknown error to a standard IError shape */
export function toIError(e) {
  const ax = e;
  const status =
    typeof ax?.response?.status === 'number' ? ax.response.status : 0;

  const retryAfterHdr = ax?.response?.headers?.['retry-after'];
  const retryAfterMs =
    retryAfterHdr != null && !Number.isNaN(Number(retryAfterHdr))
      ? Number(retryAfterHdr) * 1000
      : undefined;

  const body = ax?.response?.data;

  const kind =
    ax?.code === 'ERR_CANCELED'
      ? 'canceled'
      : ax?.code === 'ECONNABORTED'
      ? 'timeout'
      : status
      ? 'http'
      : 'network';

  return {
    status,
    message:
      body?.message ??
      ax?.message ??
      (status ? `Request failed with status ${status}` : 'Network error'),
    kind,
    code: body?.code ?? ax?.code,
    requestId: ax?.response?.headers?.['x-request-id'] ?? body?.requestId,
    retryAfterMs,
    fieldErrors: body?.errors || undefined,
    details: body && typeof body === 'object' ? body : undefined,
    timestamp: new Date().toISOString(),
  };
}

/** Default unwrap function for API responses */
export const defaultUnwrap = (resp) => resp;

/** Generic request saga */
export function* requestSaga(req, opts) {
  const {
    api,
    success,
    failure,
    unwrap = defaultUnwrap,
    retries = 0,
    retryDelayMs = 500,
    timeoutMs,
    finallyAction,
    onCancel,
  } = opts;

  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller =
      typeof AbortController !== 'undefined' ? new AbortController() : undefined;

    try {
      const { resp, timedOut } = yield race({
        resp: call(api, req, { signal: controller?.signal }),
        ...(timeoutMs ? { timedOut: delay(timeoutMs) } : {}),
      });

      if (timedOut) {
        controller?.abort();
        throw new Error('REQUEST_TIMEOUT');
      }

      const data = unwrap(resp);
      yield put(success(data));
      return;
    } catch (e) {
      if (attempt < retries) {
        const wait = typeof retryDelayMs === 'function' ? retryDelayMs(attempt) : retryDelayMs;
        yield delay(wait);
        continue;
      }
      yield put(failure(toIError(e)));
    } finally {
      if (yield cancelled()) {
        controller?.abort();
        const a = onCancel?.();
        if (a) yield put(a);
      }
      const f = finallyAction?.();
      if (f) yield put(f);
    }
  }
}
