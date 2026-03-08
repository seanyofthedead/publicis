import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { Campaign } from "./campaignTypes";

interface CampaignState {
  items: Campaign[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: CampaignState = { items: [], status: "idle", error: null };

const slice = createSlice({
  name: "campaigns",
  initialState,
  reducers: {
    setCampaigns(state, action: PayloadAction<Campaign[]>) {
      state.items = action.payload;
      state.status = "succeeded";
      state.error = null;
    },
    setCampaignsLoading(state) {
      state.status = "loading";
      state.error = null;
    },
    setCampaignsError(state, action: PayloadAction<string>) {
      state.status = "failed";
      state.error = action.payload;
    }
  }
});

export const { setCampaigns, setCampaignsLoading, setCampaignsError } = slice.actions;
export const campaignReducer = slice.reducer;
