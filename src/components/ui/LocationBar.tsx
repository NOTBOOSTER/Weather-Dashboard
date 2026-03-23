import { MapPin } from "lucide-react";
import LocationSearch from "@/components/ui/LocationSearch";
import { useLocationState } from "@/context/LocationContext";
import useGeolocation from "@/hooks/useGeolocation";
import useReverseGeocode from "@/hooks/useReverseGeocode";
import React from "react";

interface LocationBarProps {
  children?: React.ReactNode;
}

const LocationBar = ({ children }: LocationBarProps) => {
  const { customLocation, setCustomLocation } = useLocationState();
  const { coords } = useGeolocation();
  const { cityName } = useReverseGeocode(customLocation ? null : coords);

  const displayCityName = customLocation ? customLocation.label : cityName;

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-2">
        <MapPin className="text-muted shrink-0 w-3 h-3" />
        <h1 className="font-mono text-sm text-white truncate">
          {displayCityName}
        </h1>
        {customLocation && (
          <button
            onClick={() => setCustomLocation(null)}
            className="text-muted hover:text-white transition-colors"
          >
            ×
          </button>
        )}
        <button
          onClick={() => setCustomLocation(null)}
          className="text-muted hover:text-white transition-colors"
          title="Use GPS Location"
        >
          <MapPin size={14} />
        </button>
      </div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <LocationSearch
          onSelect={(c, l) => setCustomLocation({ coords: c, label: l })}
        />
        {children}
      </div>
    </div>
  );
};

export default LocationBar;
