import { useState, useRef, useEffect } from "react";
import useLocationSearch from "@/hooks/useLocationSearch";
import type { Coordinates } from "@/types/weather";

interface LocationSearchProps {
  onSelect: (coords: Coordinates, label: string) => void;
}

export default function LocationSearch({ onSelect }: LocationSearchProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { results, loading, error } = useLocationSearch(query);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const handleSelect = (
    lat: number,
    lon: number,
    name: string,
    admin1?: string,
    country?: string
  ) => {
    const label = [name, admin1, country].filter(Boolean).join(", ");
    onSelect({ lat, lon }, label);
    setIsOpen(false);
    setQuery("");
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <input
        type="text"
        placeholder="Search location..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        className="bg-[#111] border border-[#222] text-white text-sm rounded-xl px-4 py-2 w-64 focus:outline-none focus:border-[#444] placeholder:text-[#444] font-mono"
      />
      {isOpen && query.length >= 3 && (
        <div className="absolute top-full mt-1 w-full bg-card border border-[#222] rounded-xl overflow-hidden z-50">
          {loading && (
            <div className="px-4 py-3 text-sm text-[#525252]">Loading...</div>
          )}
          {!loading && error && (
            <div className="px-4 py-3 text-sm text-red-500">{error}</div>
          )}
          {!loading && !error && results.length === 0 && (
            <div className="px-4 py-3 text-sm text-[#525252]">
              No results found
            </div>
          )}
          {!loading && !error && results.length > 0 && (
            <ul>
              {results.map((r) => (
                <li
                  key={r.id}
                  onClick={() =>
                    handleSelect(
                      r.latitude,
                      r.longitude,
                      r.name,
                      r.admin1,
                      r.country
                    )
                  }
                  className="px-4 py-3 text-sm hover:bg-[#1a1a1a] cursor-pointer transition-colors"
                >
                  <div className="text-white">{r.name}</div>
                  <div className="text-[#525252] text-xs mt-0.5">
                    {[r.admin1, r.country].filter(Boolean).join(", ")}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
