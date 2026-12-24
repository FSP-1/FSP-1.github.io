import { useEffect, useState } from "react";
import type { RefObject } from "react";
import type { EnergyTelemetry } from "../types/telemetry.types";

export function useGodotTelemetry(
  iframeRef: RefObject<HTMLIFrameElement | null>
) {
  const [telemetry, setTelemetry] =
    useState<EnergyTelemetry | null>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) {
        return;
      }

      if (event.source !== iframeRef.current?.contentWindow) {
        return;
      }

      if (typeof event.data !== "string") {
        return;
      }

      try {
        const data = JSON.parse(event.data);

        if (
          data?.type !== "energy-core:telemetry" ||
          data.version !== 1 ||
          !Number.isFinite(data.energy) ||
          data.energy < 0 ||
          data.energy > 100 ||
          !Number.isFinite(data.fps) ||
          !Number.isFinite(data.rotationMultiplier) ||
          !["NOMINAL", "ACTIVE", "OVERLOAD"].includes(data.status)
        ) {
          return;
        }

        setTelemetry(data as EnergyTelemetry);
      } catch {
        // Ignore invalid messages.
      }
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener(
        "message",
        handleMessage
      );
    };
  }, [iframeRef]);

  return telemetry;
}