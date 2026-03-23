import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Coordinates } from "@/types/weather";

export interface CustomLocation {
  coords: Coordinates;
  label: string;
}

interface LocationContextType {
  customLocation: CustomLocation | null;
  setCustomLocation: (location: CustomLocation | null) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(
  undefined
);

export const LocationProvider = ({ children }: { children: ReactNode }) => {
  const [customLocation, setCustomLocation] = useState<CustomLocation | null>(
    null
  );

  return (
    <LocationContext.Provider value={{ customLocation, setCustomLocation }}>
      {children}
    </LocationContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLocationState = () => {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error("useLocationState must be used within a LocationProvider");
  }
  return context;
};
