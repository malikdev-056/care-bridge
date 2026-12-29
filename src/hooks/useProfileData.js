import { useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { reportService } from "@/services/reportService";
import { vitalsService } from "@/services/vitalsService";

export function useProfileData(categoryId) {
  const { userId, activeProfileId, version } = useApp();
  return useMemo(
    () => ({
      reports: reportService.list(userId, { profileId: activeProfileId, categoryId }),
      vitals: vitalsService.list(userId, { profileId: activeProfileId }),
    }),
    [userId, activeProfileId, categoryId, version]
  );
}