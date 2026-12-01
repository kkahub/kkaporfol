import { chartReducer } from "@modules/chartSlice";
import { searchReducer } from "@modules/searchSlice";
import { configureStore } from "@reduxjs/toolkit";

export type RootState = {
	chartReducer: ReturnType<typeof chartReducer>;
	searchReducer: ReturnType<typeof searchReducer>;
};

const isDev = process.env.CURRENT_ENV !== "production";

export const store = configureStore({
	reducer: {
		searchReducer,
		chartReducer,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({ serializableCheck: false }).concat(
			// 변수(isDev) 대신 조건을 직접 써야 빌드 시 redux-logger가 번들에서 빠짐
			process.env.CURRENT_ENV !== "production" ? [require("redux-logger").createLogger()] : [],
		),
	devTools: isDev,
});

export type AppDispatch = typeof store.dispatch;
