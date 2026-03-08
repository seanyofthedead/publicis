import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { AnalyticsOverview } from "./analyticsTypes";

interface AnalyticsState extends AnalyticsOverview {
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: AnalyticsState = {
  ctr: 0,
  cpc: 0,
  roas: 0,
  conversions: 0,
  spend: 0,
  pacing: 0,
  reach: 0,
  status: "idle",
  error: null,
};

const slice = createSlice({
  name: "analytics",
  initialState,
  reducers: {
    setOverview(state, action: PayloadAction<AnalyticsOverview>) {
      state.ctr = action.payload.ctr;
      state.cpc = action.payload.cpc;
      state.roas = action.payload.roas;
      state.conversions = action.payload.conversions;
      state.spend = action.payload.spend;
      state.pacing = action.payload.pacing;
      state.reach = action.payload.reach;
      state.status = "succeeded";
      state.error = null;
    },
    setAnalyticsLoading(state) {
      state.status = "loading";
      state.error = null;
    },
    setAnalyticsError(state, action: PayloadAction<string>) {
      state.status = "failed";
      state.error = action.payload;
    }
  }
});

export const { setOverview, setAnalyticsLoading, setAnalyticsError } = slice.actions;
export const analyticsReducer = slice.reducer;
