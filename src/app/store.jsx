// import { configureStore } from '@reduxjs/toolkit';
// import authReducer from "../features/auth_slice.jsx";

// export const store = configureStore({
//   reducer: {
//     auth:authReducer
//   },
// });
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth_slice";
import storageSession from "redux-persist/lib/storage/session"; 
import { persistStore, persistReducer } from "redux-persist";

const persistConfig = {
    key: "auth",
    storage: storageSession, 
};

const persistedAuthReducer = persistReducer(persistConfig, authReducer);

export const store = configureStore({
    reducer: {
        auth: persistedAuthReducer, 
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false, 
        }),
});

export const persistor = persistStore(store);

