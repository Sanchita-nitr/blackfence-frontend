import { apiClient } from '../repositories/apiClient';
import { normalizeApiError } from './normalizeError';

// NEW: a selector to pick the payload from the AxiosResponse
// type PickPayload = (res: AxiosResponse<any>) => unknown;

export async function request(
  { method, serviceBase, path, params, data, headers },
  ctx,
  schema,
  pick // optional function to pick data from response
) {
  const url = joinPath(serviceBase, path);
  try {
    const res = await apiClient.request({
      method,
      url,
      params,
      data,
      headers,
      signal: ctx?.signal,
    });

    const selected = pick ? pick(res) : res?.data?.data;
    return schema ? schema.parse(selected) : selected;
  } catch (e) {
    console.log('error', e);
    throw normalizeApiError(e);
  }
}

function joinPath(...parts) {
  return parts
    .filter(Boolean)
    .map((p, i) =>
      i === 0
        ? String(p).replace(/\/+$/, '')
        : String(p).replace(/^\/+/, '').replace(/\/+$/, '')
    )
    .join('/');
}
