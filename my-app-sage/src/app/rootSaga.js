import { all } from 'redux-saga/effects';
import dogSaga from '../features/dog/dogSaga.js';

export default function* rootSaga() {
  yield all([dogSaga()]);
}
