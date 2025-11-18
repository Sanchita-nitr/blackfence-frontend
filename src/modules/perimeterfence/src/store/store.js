import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import { all, spawn, call } from 'redux-saga/effects';
import { persistStore } from 'redux-persist';
import { persistedReducer } from './root-reducer';
import { vendorStatRootSaga } from './dashboard/saga';
import { vendorReportRootSaga } from './report/saga';

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(sagaMiddleware),
});

const persistor = persistStore(store);

sagaMiddleware.run(rootSaga);

/** Spawns a saga and restarts it if it throws */
export function spawnForever(saga) {
  return spawn(function* () {
    while (true) {
      try {
        yield call(saga);
        break; // if saga ever returns, stop respawning
      } catch (_e) {
        // optional: log error
      }
    }
  });
}

/** Root saga combining all sagas */
export default function* rootSaga() {
  yield all([
    spawnForever(vendorStatRootSaga),
    spawnForever(vendorReportRootSaga),
  ]);
}

export { store, persistor };
