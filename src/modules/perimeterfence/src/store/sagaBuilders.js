/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  takeLatest,
  takeLeading,
  throttle,
  debounce,
} from 'redux-saga/effects';
import { requestSaga } from './sagaHelpers';

const getType = (t) => (typeof t === 'string' ? t : t.type);

export function latest(typeOrCreator, api, success, failure, opts) {
  const type = getType(typeOrCreator);
  return function* () {
    yield takeLatest(type, function* (action) {
      yield* requestSaga(action.payload, { api, success, failure, ...opts });
    });
  };
}

export function leading(typeOrCreator, api, success, failure, opts) {
  const type = getType(typeOrCreator);
  return function* () {
    yield takeLeading(type, function* (action) {
      yield* requestSaga(action.payload, { api, success, failure, ...opts });
    });
  };
}

export function throttled(ms, typeOrCreator, api, success, failure, opts) {
  const type = getType(typeOrCreator);
  return function* () {
    yield throttle(ms, type, function* (action) {
      yield* requestSaga(action.payload, { api, success, failure, ...opts });
    });
  };
}

export function debounced(ms, typeOrCreator, api, success, failure, opts) {
  const type = getType(typeOrCreator);
  return function* () {
    yield debounce(ms, type, function* (action) {
      yield* requestSaga(action.payload, { api, success, failure, ...opts });
    });
  };
}
