import { combineReducers } from "@reduxjs/toolkit";

import { analyticsReducer } from "../features/analytics/analyticsSlice";
import { campaignReducer } from "../features/campaigns/campaignSlice";
import { chatReducer } from "../features/chat/chatSlice";
import { recommendationReducer } from "../features/recommendations/recommendationSlice";

export const rootReducer = combineReducers({
  campaigns: campaignReducer,
  analytics: analyticsReducer,
  chat: chatReducer,
  recommendations: recommendationReducer
});
