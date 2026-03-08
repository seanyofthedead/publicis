import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchCampaigns } from "../features/campaigns/campaignApi";
import { setCampaigns, setCampaignsError, setCampaignsLoading } from "../features/campaigns/campaignSlice";
import type { RootState } from "../store";

export function useCampaigns() {
  const dispatch = useDispatch();
  const campaignsState = useSelector((state: RootState) => state.campaigns);

  useEffect(() => {
    dispatch(setCampaignsLoading());
    fetchCampaigns()
      .then((items) => dispatch(setCampaigns(items)))
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : "Failed to load campaigns";
        dispatch(setCampaignsError(message));
      });
  }, [dispatch]);

  return campaignsState;
}
