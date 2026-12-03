export type RequestPayload = {
  current: number;
  size: number;

  shipmentState?: 1 | 2 | 3 | 4 | 5;

  tmsType: number;
  sendNetworkCode: string;
  timeType: number;

  startTime: string;
  endTime: string;

  countryId: string;
};
