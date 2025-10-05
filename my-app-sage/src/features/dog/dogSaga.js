import { call, put, takeLatest } from "redux-saga/effects";
import { fetchDog, setLoading, fetchDogSuccess, fetchDogFailure } from "./dogSlice.js";
import { fetchRandomDog } from "../../api/dogApi.js";

function* handleFetchDog() {
  try {
    yield put(setLoading());
    const imageUrl = yield call(fetchRandomDog);
    yield put(fetchDogSuccess(imageUrl));
  } catch (err) {
    yield put(fetchDogFailure(err.message));
  }
}

export default function* dogSaga() {
  yield takeLatest(fetchDog.type, handleFetchDog);
}
