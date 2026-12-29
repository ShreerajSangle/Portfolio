// Measured results behind the charts. Each block names its source; don't edit a
// number here without rerunning or rereading that source.

/** Mean cyclists per hour by weekday (Monday first) and hour, 2023. Sum of the
 * seven counters with a full year of data, from the CSV in the bicycle project. */
export const cyclistsByHour = [
  [43, 13, 13, 10, 12, 48, 177, 430, 855, 447, 287, 300, 363, 394, 354, 405, 545, 862, 733, 466, 334, 220, 136, 74],
  [40, 9, 9, 9, 15, 58, 226, 604, 1190, 576, 300, 301, 360, 391, 349, 418, 631, 1076, 908, 577, 407, 271, 168, 96],
  [50, 12, 10, 10, 14, 61, 229, 589, 1169, 554, 277, 281, 338, 398, 336, 397, 576, 992, 866, 554, 405, 273, 178, 104],
  [55, 14, 12, 12, 14, 58, 218, 544, 1124, 552, 301, 300, 357, 401, 355, 421, 584, 968, 866, 542, 412, 276, 191, 124],
  [76, 19, 19, 17, 16, 51, 183, 389, 704, 424, 279, 298, 390, 440, 389, 424, 541, 678, 571, 417, 313, 223, 169, 125],
  [90, 34, 35, 29, 22, 24, 63, 127, 215, 342, 394, 435, 474, 465, 428, 415, 394, 370, 342, 298, 237, 179, 135, 106],
  [80, 34, 35, 28, 20, 23, 48, 99, 217, 317, 409, 474, 504, 469, 439, 413, 385, 347, 336, 288, 235, 163, 114, 74],
];

/** Stock project, AMZN_metrics.txt: averages across ARIMA, XGBoost and LSTM. */
export const horizons = [
  { days: 1, rmse: 19.27, direction: 48.7 },
  { days: 5, rmse: 21.09, direction: 48.7 },
  { days: 20, rmse: 26.11, direction: 49.3 },
];

/** SoulSense thesis, table 6-4: average response in ms with 1, 5 and 10 users. */
export const latency = [
  { name: "Personas", ms: [15, 22, 35] },
  { name: "Mood entries", ms: [18, 28, 42] },
  { name: "Goals", ms: [20, 30, 48] },
  { name: "AI chat", ms: [850, 1120, 1450] },
];

/** SoulSense, server/emotion_detection.ts: output for three sample sentences. */
export const riskChecks = [
  { text: "I got the job, I'm so happy and grateful!", emotion: "Joy", found: "happy, grateful", flags: "" },
  { text: "I'm stressed and overwhelmed with deadlines this week", emotion: "Anxiety", found: "stressed, overwhelmed", flags: "" },
  { text: "I feel hopeless, like I can't go on", emotion: "Despair", found: "hopeless, can't go on", flags: "hopeless, can't go on" },
];
