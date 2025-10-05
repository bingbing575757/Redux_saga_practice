import {configureStore} from '@reduxjs/toolkit'
import createSagaMiddleware from 'redux-saga'
import rootReducer from './rootReducer.js'
import rootSaga from './rootSaga.js'
const sagaMiddleware = createSagaMiddleware()

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }) // 关掉 thunk
      .concat(sagaMiddleware),
});


sagaMiddleware.run(rootSaga)

export default store