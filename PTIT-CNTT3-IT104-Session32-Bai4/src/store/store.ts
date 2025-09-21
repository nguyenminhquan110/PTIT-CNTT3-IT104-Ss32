// store/store.ts
import { createStore, combineReducers } from "redux";
import randomReducer from "./randomReducer";

const rootReducer = combineReducers({
  random: randomReducer
});

const store = createStore(rootReducer);

export default store;
