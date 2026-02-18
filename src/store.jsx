import inventoryReducer from "./reducer";
import { applyMiddleware, createStore } from "redux";
import { thunk } from "redux-thunk";

const store = createStore(inventoryReducer, applyMiddleware(thunk))

export default store