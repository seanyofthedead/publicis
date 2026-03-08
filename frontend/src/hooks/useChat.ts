import { useSelector } from "react-redux";

import type { RootState } from "../store";

export function useChat() {
  return useSelector((state: RootState) => state.chat.messages);
}
