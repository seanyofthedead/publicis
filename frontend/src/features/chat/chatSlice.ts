import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { ChatMessage } from "./chatTypes";

interface ChatState {
  messages: ChatMessage[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: ChatState = { messages: [], status: "idle", error: null };

const slice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    addMessage(state, action: PayloadAction<ChatMessage>) {
      state.messages.push(action.payload);
      state.status = "succeeded";
      state.error = null;
    },
    setChatLoading(state) {
      state.status = "loading";
      state.error = null;
    },
    setChatError(state, action: PayloadAction<string>) {
      state.status = "failed";
      state.error = action.payload;
    }
  }
});

export const { addMessage, setChatLoading, setChatError } = slice.actions;
export const chatReducer = slice.reducer;
