"use client";
import { Provider } from "react-redux";
import store from "./store/store";

 // ✅ This makes ReduxProvider a Client Component


export default function ReduxProvider({ children }) {
    return <Provider store={store}>{children}</Provider>;
}
