import { useSelector } from "react-redux";

import type { RootState } from "../store";

export function useRecommendations() {
  return useSelector((state: RootState) => state.recommendations);
}
