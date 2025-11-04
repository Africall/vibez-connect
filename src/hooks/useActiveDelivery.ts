import { useEffect, useState, useCallback } from "react";
import {
  getActiveDelivery,
  updateDeliveryStatus,
  type DeliveryStatus,
} from "../lib/deliveries";

export function useActiveDelivery() {
  const [delivery, setDelivery] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getActiveDelivery();
      setDelivery(data);
      setError(null);
    } catch (err: any) {
      console.error(err);
      setError(err.message ?? "Failed to load delivery");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const advance = useCallback(
    async (nextStatus: DeliveryStatus, extra?: Record<string, any>) => {
      if (!delivery) return;
      if (updating) return;
      setUpdating(true);
      setError(null);
      try {
        await updateDeliveryStatus(delivery.id, delivery.status, nextStatus, extra);
        await load();
      } catch (err: any) {
        console.error(err);
        setError(err.message ?? "Failed to update delivery status");
      } finally {
        setUpdating(false);
      }
    },
    [delivery, load, updating]
  );

  return {
    delivery,
    loading,
    updating,
    error,
    refresh: load,
    advance,
  };
}
