import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { Recommendation } from "./recommendationTypes";

interface RecommendationState {
  items: Recommendation[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: RecommendationState = { items: [], status: "idle", error: null };

const slice = createSlice({
  name: "recommendations",
  initialState,
  reducers: {
    setRecommendations(state, action: PayloadAction<Recommendation[]>) {
      state.items = action.payload;
      state.status = "succeeded";
      state.error = null;
    },
    setRecommendationsLoading(state) {
      state.status = "loading";
      state.error = null;
    },
    setRecommendationsError(state, action: PayloadAction<string>) {
      state.status = "failed";
      state.error = action.payload;
    }
  }
});

export const { setRecommendations, setRecommendationsLoading, setRecommendationsError } = slice.actions;
export const recommendationReducer = slice.reducer;
