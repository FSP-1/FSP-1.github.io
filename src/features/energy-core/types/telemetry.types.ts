export type ReactorStatus =
  | "NOMINAL"
  | "ACTIVE"
  | "OVERLOAD";

export interface EnergyTelemetry {
  type: "energy-core:telemetry";
  version: 1;
  energy: number;
  status: ReactorStatus;
  rotationMultiplier: number;
  fps: number;
}