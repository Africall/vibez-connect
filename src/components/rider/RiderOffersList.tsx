import { useEffect, useState } from "react";
import { fetchDeliveryOffers, acceptDeliveryOffer } from "../../lib/offers";

export function RiderOffersList({ onAccepted }: { onAccepted?: () => void }) {
  const [offers, setOffers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchDeliveryOffers();
      setOffers(data);
      setError(null);
    } catch (err: any) {
      console.error(err);
      setError(err.message ?? "Failed to load offers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAccept = async (id: string) => {
    if (accepting) return;
    setAccepting(id);
    try {
      await acceptDeliveryOffer(id);
      // reload list
      await load();
      // notify parent (dashboard) to refresh active delivery
      onAccepted && onAccepted();
      // Show success message
      setError(null);
    } catch (err: any) {
      console.error(err);
      setError(err.message ?? "Failed to accept offer");
    } finally {
      setAccepting(null);
    }
  };

  if (loading) {
    return (
      <div className="rounded-lg border p-4 text-sm text-muted-foreground">
        Loading nearby delivery offers...
      </div>
    );
  }

  if (offers.length === 0) {
    return (
      <div className="rounded-lg border p-4 text-sm text-muted-foreground">
        No offers right now. Stay online to get new requests.
      </div>
    );
  }

  return (
    <div className="rounded-lg border p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-sm">Available deliveries near you</h2>
        <button
          onClick={load}
          className="text-xs text-blue-600 hover:underline"
        >
          Refresh
        </button>
      </div>
      {error && (
        <p className="text-xs text-red-500">
          {error}
        </p>
      )}
      <div className="space-y-2">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="rounded-md border p-3 flex items-center justify-between gap-3"
          >
            <div className="text-sm">
              <p className="font-medium">{offer.pickup_address}</p>
              <p className="text-xs text-muted-foreground">
                → {offer.dropoff_address}
              </p>
              {offer.earnings && (
                <p className="text-xs mt-1">
                  Earnings: <span className="font-semibold">KES {offer.earnings}</span>
                </p>
              )}
            </div>
            <button
              onClick={() => handleAccept(offer.id)}
              disabled={accepting === offer.id}
              className="px-3 py-1 rounded bg-emerald-600 text-white text-xs"
            >
              {accepting === offer.id ? "Accepting..." : "Accept"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
