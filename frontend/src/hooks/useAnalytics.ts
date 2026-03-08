import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchAnalytics } from "../features/analytics/analyticsApi";
import { setAnalyticsError, setAnalyticsLoading, setOverview } from "../features/analytics/analyticsSlice";
import type { RootState } from "../store";

export function useAnalytics() {
  const dispatch = useDispatch();
  const analyticsState = useSelector((state: RootState) => state.analytics);

  useEffect(() => {
    dispatch(setAnalyticsLoading());
    fetchAnalytics()
      .then((result) => dispatch(setOverview(result)))
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : "Failed to load analytics";
        dispatch(setAnalyticsError(message));
      });
  }, [dispatch]);

  return analyticsState;
}
