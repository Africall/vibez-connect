import React, { useState, useEffect, useCallback } from 'react';
import { GoogleMap, useLoadScript, Marker, DirectionsRenderer, DirectionsService } from '@react-google-maps/api';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { RiderLocation } from '@/types/rider';

interface DeliveryMapProps {
  orderId: string;
  vendorLocation: { lat: number; lng: number };
  customerLocation: { lat: number; lng: number };
  deliveryStatus: string;
}

const DeliveryMap: React.FC<DeliveryMapProps> = ({
  orderId,
  vendorLocation,
  customerLocation,
  deliveryStatus
}) => {
  const [riderLocation, setRiderLocation] = useState<RiderLocation | null>(null);
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
    libraries: ['places', 'geometry']
  });

  // Subscribe to rider location updates
  useEffect(() => {
    const channel = supabase
      .channel(`rider-location-${orderId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'rider_locations',
          filter: `order_id=eq.${orderId}`
        },
        (payload) => {
          const newLocation = payload.new as RiderLocation;
          setRiderLocation(newLocation);
        }
      )
      .subscribe();

    // Initial fetch of rider location
    fetchRiderLocation();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [orderId]);

  const fetchRiderLocation = async () => {
    try {
      const { data, error } = await supabase
        .from('rider_locations')
        .select('*')
        .eq('order_id', orderId)
        .order('timestamp', { ascending: false })
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 is "not found"
        console.error('Error fetching rider location:', error);
        return;
      }

      if (data) {
        setRiderLocation(data);
      }
    } catch (error) {
      console.error('Error fetching rider location:', error);
    }
  };

  const directionsCallback = useCallback((response: google.maps.DirectionsResult | null) => {
    if (response !== null) {
      if ((response as any).status === 'OK') {
        setDirections(response);
      } else {
        console.error('Directions request failed:', (response as any).status);
      }
    }
  }, []); // eslint-disable-line @typescript-eslint/no-explicit-any

  const getDirectionsRequest = useCallback(() => {
    if (!riderLocation) return null;

    let origin, destination;

    switch (deliveryStatus) {
      case 'picked_up':
        // Rider is at vendor, going to customer
        origin = vendorLocation;
        destination = customerLocation;
        break;
      case 'in_transit':
        // Rider is moving from vendor to customer
        origin = riderLocation;
        destination = customerLocation;
        break;
      case 'arrived':
        // Rider has arrived at customer
        origin = customerLocation;
        destination = customerLocation;
        break;
      default:
        return null;
    }

    return {
      origin,
      destination,
      travelMode: google.maps.TravelMode.DRIVING,
    };
  }, [riderLocation, vendorLocation, customerLocation, deliveryStatus]);

  const onMapLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
    setIsMapLoaded(true);
  }, []);

  const getStatusMessage = () => {
    switch (deliveryStatus) {
      case 'picked_up':
        return 'Rider has picked up your order from the vendor';
      case 'in_transit':
        return 'Rider is on the way to your location';
      case 'arrived':
        return 'Rider has arrived at your doorstep!';
      default:
        return 'Preparing your order...';
    }
  };

  const getStatusColor = () => {
    switch (deliveryStatus) {
      case 'picked_up':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'in_transit':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'arrived':
        return 'bg-green-50 text-green-700 border-green-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  if (loadError) {
    return (
      <Card className="p-4">
        <div className="text-center text-red-500">
          Error loading map. Please check your internet connection.
        </div>
      </Card>
    );
  }

  if (!isLoaded) {
    return (
      <Card className="p-4">
        <div className="text-center">Loading map...</div>
      </Card>
    );
  }

  const center = riderLocation || vendorLocation;

  return (
    <Card className="p-4">
      <div className="mb-4">
        <Badge className={getStatusColor()}>
          🚴 {getStatusMessage()}
        </Badge>
      </div>

      <div className="aspect-video bg-muted rounded-lg overflow-hidden">
        <GoogleMap
          mapContainerStyle={{ width: '100%', height: '100%' }}
          center={center}
          zoom={15}
          onLoad={onMapLoad}
          options={{
            zoomControl: true,
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false,
          }}
        >
          {/* Vendor Marker */}
          <Marker
            position={vendorLocation}
            icon={{
              url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="20" cy="20" r="18" fill="#ef4444" stroke="white" stroke-width="3"/>
                  <text x="20" y="25" text-anchor="middle" fill="white" font-size="16" font-weight="bold">🏪</text>
                </svg>
              `),
              scaledSize: new google.maps.Size(40, 40),
            }}
            title="Vendor Location"
          />

          {/* Customer Marker */}
          <Marker
            position={customerLocation}
            icon={{
              url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="20" cy="20" r="18" fill="#10b981" stroke="white" stroke-width="3"/>
                  <text x="20" y="25" text-anchor="middle" fill="white" font-size="16" font-weight="bold">🏠</text>
                </svg>
              `),
              scaledSize: new google.maps.Size(40, 40),
            }}
            title="Delivery Address"
          />

          {/* Rider Marker */}
          {riderLocation && (
            <Marker
              position={riderLocation}
              icon={{
                url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                  <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="20" r="18" fill="#3b82f6" stroke="white" stroke-width="3"/>
                    <text x="20" y="25" text-anchor="middle" fill="white" font-size="16" font-weight="bold">🚴</text>
                  </svg>
                `),
                scaledSize: new google.maps.Size(40, 40),
              }}
              title="Rider Location"
              animation={google.maps.Animation.BOUNCE}
            />
          )}

          {/* Directions Service */}
          {isMapLoaded && getDirectionsRequest() && (
            <DirectionsService
              options={getDirectionsRequest()!}
              callback={directionsCallback}
            />
          )}

          {/* Directions Renderer */}
          {directions && (
            <DirectionsRenderer
              options={{
                directions: directions,
                suppressMarkers: true,
                polylineOptions: {
                  strokeColor: '#3b82f6',
                  strokeWeight: 4,
                  strokeOpacity: 0.8,
                },
              }}
            />
          )}
        </GoogleMap>
      </div>

      <div className="mt-4 text-sm text-muted-foreground">
        <div className="flex items-center justify-between">
          <span>🟥 Vendor</span>
          <span>🟩 Your Location</span>
          <span>🟦 Rider</span>
        </div>
      </div>
    </Card>
  );
};

export default DeliveryMap;
