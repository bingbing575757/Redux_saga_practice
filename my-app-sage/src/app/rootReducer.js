// src/app/rootReducer.js
import { combineReducers } from '@reduxjs/toolkit';
import dogReducer from '../features/dog/dogSlice.js';

const rootReducer = combineReducers({
  dog: dogReducer,
});

export default rootReducer;
