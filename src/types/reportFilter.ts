export type ReportFilter = {
  shipmentState: "all" | 1 | 2 | 3 | 4 | 5;
  startTime: string;
  endTime: string;
  shipmentName?: string;
};
