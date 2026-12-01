import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import { DataProps } from "@/types/chart";

interface CountriesThunk {
	countries: DataProps[];
	selectCountries: DataProps[];
	total: number;
	isLoading: string;
	error: string | undefined | null;
}

const initialState: CountriesThunk = {
	countries: [],
	selectCountries: [],
	total: 0,
	isLoading: "false",
	error: null,
};

const COUNTRIES_API = "https://api.restcountries.com/countries/v5";
const PAGE_LIMIT = 100; // 무료 플랜의 요청당 최대 개수

// thunk 생성
export const asyncCountries = createAsyncThunk("chart/getCountries", async (payload, thunkAPI) => {
	try {
		const countries = [];
		for (let offset = 0; ; offset += PAGE_LIMIT) {
			const response = await axios.get(COUNTRIES_API, {
				headers: {
					Authorization: `Bearer ${process.env.NEXT_PUBLIC_RESTCOUNTRIES_KEY}`,
				},
				params: {
					response_fields: "names.official,names.translations.kor,population",
					limit: PAGE_LIMIT,
					offset,
				},
			});
			const { objects } = response.data.data;
			countries.push(...objects);
			if (objects.length < PAGE_LIMIT) break;
		}
		// v5 응답을 차트가 쓰던 v3.1 형태로 맞춤
		return thunkAPI.fulfillWithValue(
			countries
				.filter((c) => c.names.translations?.kor)
				.map((c) => ({
					name: { official: c.names.official },
					translations: { kor: c.names.translations.kor },
					population: c.population,
				})),
		);
	} catch (error) {
		return thunkAPI.rejectWithValue(error);
	}
});

// 리듀서
const chartSlice = createSlice({
	name: "chart",
	initialState,
	reducers: {
		setData: (state, action) => ({
			...state,
			countries: action.payload,
		}),
		sortData: (state, action) => ({
			...state,
			selectCountries: action.payload,
		}),
	},
	extraReducers: (builder) => {
		builder
			.addCase(asyncCountries.pending, (state) => {
				state.isLoading = "pending";
			})
			.addCase(asyncCountries.fulfilled, (state, action) => {
				state.isLoading = "fulfilled";

				state.countries = action.payload;

				state.total = action.payload.length;
			})
			.addCase(asyncCountries.rejected, (state, action) => {
				state.isLoading = "rejected";

				state.error = action.error.message;
			});
	},
});

export const chart = chartSlice.name;
export const { setData, sortData } = chartSlice.actions;
export const chartReducer = chartSlice.reducer;
export default chartSlice;
