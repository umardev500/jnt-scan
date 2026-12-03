import { useEffect, useState } from "react";
import { getReports } from "../api/report.api";
import type { RecordItem } from "../types/report";
import type { ReportFilter } from "../types/reportFilter";
import { useApi } from "../context/ApiContext";

export const useReport = (filters: ReportFilter) => {
  const [data, setData] = useState<RecordItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { apiUrl } = useApi();

  const fetchReports = async (params: ReportFilter) => {
    // ❌ Guard: don't fetch if apiUrl is empty
    if (!apiUrl) return;

    try {
      setLoading(true);
      setError(null);

      const payload = {
        current: 1,
        size: 100,
        ...(params.shipmentState === "all"
          ? {}
          : { shipmentState: params.shipmentState }),
        tmsType: 1,
        sendNetworkCode: "BTN777",
        timeType: 2,
        startTime: params.startTime,
        endTime: params.endTime,
        countryId: "1",
        shipmentName: params.shipmentName,
      };

      const firstResponse = await getReports(payload, apiUrl);
      const allRecords = [...firstResponse.data.records];
      const total = firstResponse.data.total;
      const reportedPages = firstResponse.data.pages;
      const pagesFromTotal = total > allRecords.length
        ? Math.ceil(total / Math.max(allRecords.length, 1))
        : 1;
      const pageCount = Math.min(
        1000,
        Math.max(reportedPages || 1, pagesFromTotal),
      );

      for (let current = 2; current <= pageCount; current += 1) {
        const pageResponse = await getReports({ ...payload, current }, apiUrl);
        const pageRecords = pageResponse.data.records;

        if (pageRecords.length === 0) break;
        allRecords.push(...pageRecords);
      }

      setData(allRecords);
    } catch (err) {
      console.log(err);
      setError("Failed to fetch report");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Run only when filters change AND apiUrl is set
  useEffect(() => {
    if (!apiUrl) return; // ❌ skip if no URL yet
    fetchReports(filters);
  }, [filters, apiUrl]);

  return {
    data,
    loading,
    error,
    refetch: () => fetchReports(filters),
  };
};
