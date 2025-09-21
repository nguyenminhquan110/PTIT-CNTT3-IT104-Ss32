// store/store.ts
import { createStore, combineReducers } from "redux";
import companyReducer from "./companyReducer";

const rootReducer = combineReducers({
  companyState: companyReducer
});

const store = createStore(rootReducer);

export default store;
