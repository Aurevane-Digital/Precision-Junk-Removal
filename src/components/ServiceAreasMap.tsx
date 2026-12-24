import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  Circle,
  InfoWindow,
  Map,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowRight, ExternalLink, LocateFixed, MapPin, Phone } from 'lucide-react';
import { BRAND, SERVICE_CITIES, ServiceCity } from '../data/siteData';

const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const FALLBACK_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Northwest+Arkansas';
const CACHE_STORAGE_KEY = 'pjr_nwa_service_area_places_v1';
// Per Google Maps Platform Service Specific Terms, lat/lng values cached at most 30 days.
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const METERS_PER_MILE = 1609.344;
const RADIUS_BUFFER_METERS = 5 * METERS_PER_MILE; // 5-mile buffer beyond farthest served city

export interface ResolvedCityLocation {
  name: string;
  placeId: string;
  lat: number;
  lng: number;
  cachedAt: number;
}

type LocationCacheMap = Record<string, ResolvedCityLocation>;

interface ServiceAreasMapProps {
  selectedCityName: string | null;
  onSelectCityPin: (cityName: string | null) => void;
  onRequestQuoteForCity: (cityName: string) => void;
}

function readLocationCache(): LocationCacheMap {
  try {
    const raw = window.localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const now = Date.now();
    const valid: LocationCacheMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!value || typeof value !== 'object') continue;
      const entry = value as Partial<ResolvedCityLocation>;
      if (
        typeof entry.name === 'string' &&
        typeof entry.placeId === 'string' &&
        typeof entry.lat === 'number' &&
        Number.isFinite(entry.lat) &&
        typeof entry.lng === 'number' &&
        Number.isFinite(entry.lng) &&
        typeof entry.cachedAt === 'number' &&
        now - entry.cachedAt < CACHE_TTL_MS
      ) {
        valid[key] = entry as ResolvedCityLocation;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

function writeLocationCache(cache: LocationCacheMap) {
  try {
    window.localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota or private-browsing errors.
  }
}

function haversineMeters(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const earthRadius = 6371000;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * earthRadius * Math.asin(Math.min(1, Math.sqrt(h)));
}

function computeCoverageCircle(locations: ResolvedCityLocation[]) {
  if (locations.length === 0) return null;
  let sumLat = 0;
  let sumLng = 0;
  for (const loc of locations) {
    sumLat += loc.lat;
    sumLng += loc.lng;
  }
  const center = {
    lat: sumLat / locations.length,
    lng: sumLng / locations.length,
  };
  let maxDist = 0;
  for (const loc of locations) {
    const d = haversineMeters(center, { lat: loc.lat, lng: loc.lng });
    if (d > maxDist) maxDist = d;
  }
  const radiusMeters = Math.max(maxDist + RADIUS_BUFFER_METERS, 15 * METERS_PER_MILE);
  const radiusMiles = Math.round(radiusMeters / METERS_PER_MILE);
  return { center, radiusMeters, radiusMiles };
}

function getCircleBoundsLiteral(
  center: { lat: number; lng: number },
  radiusMeters: number
): google.maps.LatLngBoundsLiteral {
  const latDelta = radiusMeters / 111320;
  const lngDelta = radiusMeters / (111320 * Math.max(0.2, Math.cos((center.lat * Math.PI) / 180)));
  return {
    north: center.lat + latDelta,
    south: center.lat - latDelta,
    east: center.lng + lngDelta,
    west: center.lng - lngDelta,
  };
}

function isQuotaError(err: unknown): boolean {
  const text = String(
    err && typeof err === 'object' && 'message' in err
      ? (err as { message?: unknown }).message
      : err
  );
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('QuotaExceededError') ||
    text.includes('OverQuota') ||
    text.includes('429')
  );
}

interface CityMarkerProps {
  city: ServiceCity;
  position: { lat: number; lng: number };
  zIndex: number;
  isSelected: boolean;
  onHoverChange: (cityName: string | null) => void;
  onMarkerClick: (
    cityName: string,
    marker: google.maps.marker.AdvancedMarkerElement
  ) => void;
  onRegisterMarker: (
    cityName: string,
    marker: google.maps.marker.AdvancedMarkerElement | null
  ) => void;
}

function CityMarker({
  city,
  position,
  zIndex,
  isSelected,
  onHoverChange,
  onMarkerClick,
  onRegisterMarker,
}: CityMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  useEffect(() => {
    onRegisterMarker(city.name, marker);
    return () => onRegisterMarker(city.name, null);
  }, [city.name, marker, onRegisterMarker]);

  return (
    <AdvancedMarker
      ref={markerRef}
      position={position}
      title={`${city.name}, AR — ${city.county}`}
      zIndex={zIndex}
      onMouseEnter={() => onHoverChange(city.name)}
      onMouseLeave={() => onHoverChange(null)}
      onClick={() => {
        if (marker) {
          onMarkerClick(city.name, marker);
        }
      }}
    >
      <Pin
        background={isSelected ? '#141416' : '#DC2626'}
        borderColor={isSelected ? '#DC2626' : '#FFFFFF'}
        glyphColor="#FFFFFF"
        scale={isSelected ? 1.18 : 1.0}
      />
    </AdvancedMarker>
  );
}

interface ServiceAreaMapViewportProps {
  locations: ResolvedCityLocation[];
  coverage: {
    center: { lat: number; lng: number };
    radiusMeters: number;
    radiusMiles: number;
  };
  selectedCityName: string | null;
  onSelectCityPin: (cityName: string | null) => void;
  onRequestQuoteForCity: (cityName: string) => void;
  fitSignal: number;
}

function ServiceAreaMapViewport({
  locations,
  coverage,
  selectedCityName,
  onSelectCityPin,
  onRequestQuoteForCity,
  fitSignal,
}: ServiceAreaMapViewportProps) {
  const map = useMap();
  const [hoveredCityName, setHoveredCityName] = useState<string | null>(null);
  const markersByCityRef = useRef<Record<string, google.maps.marker.AdvancedMarkerElement | null>>({});
  const [activeAnchor, setActiveAnchor] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const lastFittedCountRef = useRef(0);

  const cityMetaByName = useMemo(() => {
    const dict: Record<string, ServiceCity> = {};
    for (const city of SERVICE_CITIES) {
      dict[city.name] = city;
    }
    return dict;
  }, []);

  const locationByCityName = useMemo(() => {
    const dict: Record<string, ResolvedCityLocation> = {};
    for (const loc of locations) {
      dict[loc.name] = loc;
    }
    return dict;
  }, [locations]);

  // Sort northern cities first so southern markers render cleanly in front.
  const sortedLocations = useMemo(() => {
    return [...locations]
      .sort((a, b) => b.lat - a.lat)
      .map((loc, idx) => ({ loc, baseZIndex: idx + 1 }));
  }, [locations]);

  const registerMarker = useCallback(
    (cityName: string, marker: google.maps.marker.AdvancedMarkerElement | null) => {
      markersByCityRef.current[cityName] = marker;
      if (selectedCityName === cityName && marker) {
        setActiveAnchor(marker);
      }
    },
    [selectedCityName]
  );

  const fitCoverage = useCallback(() => {
    if (!map) return;
    const bounds = getCircleBoundsLiteral(coverage.center, coverage.radiusMeters);
    map.fitBounds(bounds, 24);
  }, [map, coverage.center, coverage.radiusMeters]);

  useEffect(() => {
    if (!map || selectedCityName) return;
    if (locations.length > lastFittedCountRef.current) {
      lastFittedCountRef.current = locations.length;
      fitCoverage();
    }
  }, [map, locations.length, selectedCityName, fitCoverage]);

  useEffect(() => {
    if (fitSignal > 0) {
      fitCoverage();
    }
  }, [fitSignal, fitCoverage]);

  // Sync map focus and InfoWindow anchor when a city is picked from the directory.
  useEffect(() => {
    if (!map) return;
    if (!selectedCityName) {
      setActiveAnchor(null);
      return;
    }
    const loc = locationByCityName[selectedCityName];
    if (loc) {
      map.panTo({ lat: loc.lat, lng: loc.lng });
      const currentZoom = map.getZoom() ?? 9;
      if (currentZoom < 11) {
        map.setZoom(11);
      }
    }
    const marker = markersByCityRef.current[selectedCityName] ?? null;
    setActiveAnchor(marker);
  }, [map, selectedCityName, locationByCityName]);

  const handleMarkerClick = useCallback(
    (cityName: string, marker: google.maps.marker.AdvancedMarkerElement) => {
      setActiveAnchor(marker);
      onSelectCityPin(cityName);
    },
    [onSelectCityPin]
  );

  const selectedCityMeta = selectedCityName ? cityMetaByName[selectedCityName] : null;
  const selectedCityLoc = selectedCityName ? locationByCityName[selectedCityName] : null;

  return (
    <>
      <Map
        defaultCenter={coverage.center}
        defaultZoom={9}
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={[ATTRIBUTION_ID]}
        gestureHandling="cooperative"
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl={true}
        clickableIcons={false}
        className="w-full h-full"
      >
        <Circle
          center={coverage.center}
          radius={coverage.radiusMeters}
          strokeColor="#DC2626"
          strokeOpacity={0.75}
          strokeWeight={2}
          fillColor="#DC2626"
          fillOpacity={0.09}
          clickable={false}
        />

        {sortedLocations.map(({ loc, baseZIndex }) => {
          const meta = cityMetaByName[loc.name];
          if (!meta) return null;
          const isSelected = selectedCityName === loc.name;
          const isHovered = hoveredCityName === loc.name;
          const zIndex = isSelected ? 1000 : isHovered ? 999 : baseZIndex;
          return (
            <CityMarker
              key={loc.name}
              city={meta}
              position={{ lat: loc.lat, lng: loc.lng }}
              zIndex={zIndex}
              isSelected={isSelected}
              onHoverChange={setHoveredCityName}
              onMarkerClick={handleMarkerClick}
              onRegisterMarker={registerMarker}
            />
          );
        })}

        {selectedCityMeta && selectedCityLoc && activeAnchor && (
          <InfoWindow
            anchor={activeAnchor}
            pixelOffset={[0, -6]}
            onCloseClick={() => {
              setActiveAnchor(null);
              onSelectCityPin(null);
            }}
          >
            <div className="min-w-[190px] max-w-[230px] px-0.5 py-0.5 font-body text-[#111113]">
              <p className="text-[15px] font-semibold leading-tight text-[#111113]">
                {selectedCityMeta.name}, AR
              </p>
              <p className="text-[12px] text-[#71717A] mt-0.5">{selectedCityMeta.county}</p>
              <p className="text-[12.5px] leading-[17px] text-[#3F3F46] mt-2">
                {selectedCityMeta.note}
              </p>
              <button
                type="button"
                onClick={() => onRequestQuoteForCity(selectedCityMeta.name)}
                className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-[7px] bg-[#DC2626] hover:bg-[#B91C1C] px-3 py-1.5 text-[12.5px] font-medium text-white transition-colors cursor-pointer"
              >
                <span>Quote in {selectedCityMeta.name}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </InfoWindow>
        )}
      </Map>
    </>
  );
}

interface InnerMapLoaderProps extends ServiceAreasMapProps {}

function InnerMapLoader({
  selectedCityName,
  onSelectCityPin,
  onRequestQuoteForCity,
}: InnerMapLoaderProps) {
  const placesLibrary = useMapsLibrary('places');
  const [locations, setLocations] = useState<ResolvedCityLocation[]>(() => {
    const cache = readLocationCache();
    return SERVICE_CITIES.map((c) => cache[c.name]).filter(
      (entry): entry is ResolvedCityLocation => Boolean(entry)
    );
  });
  const [errorState, setErrorState] = useState<'none' | 'quota' | 'failed'>('none');
  const [loading, setLoading] = useState<boolean>(() => {
    const cache = readLocationCache();
    return SERVICE_CITIES.some((c) => !cache[c.name]);
  });
  const [fitSignal, setFitSignal] = useState(0);

  const cityListKey = SERVICE_CITIES.map((c) => c.name).join('|');
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: Promise<ResolvedCityLocation[]>;
  } | null>(null);

  // Stop infinite spinner if auth/quota fails or the Maps SDK never loads on the live host.
  useEffect(() => {
    const onQuotaOrAuthFailure = () => {
      setLocations((prev) => {
        if (prev.length === 0) {
          setErrorState('quota');
          setLoading(false);
        }
        return prev;
      });
    };
    window.addEventListener('gmp-quota-exceeded', onQuotaOrAuthFailure);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaOrAuthFailure);
  }, []);

  useEffect(() => {
    if (placesLibrary || locations.length > 0 || errorState !== 'none') return;
    const timeoutId = window.setTimeout(() => {
      setErrorState('failed');
      setLoading(false);
    }, 8000);
    return () => window.clearTimeout(timeoutId);
  }, [placesLibrary, locations.length, errorState]);

  useEffect(() => {
    if (!placesLibrary) return;
    if (lastFetchedKeyRef.current === cityListKey) return;

    const cached = readLocationCache();
    const missingCities = SERVICE_CITIES.filter((c) => !cached[c.name]);
    if (missingCities.length === 0) {
      const allCached = SERVICE_CITIES.map((c) => cached[c.name]);
      setLocations(allCached);
      setLoading(false);
      lastFetchedKeyRef.current = cityListKey;
      return;
    }

    let cancelled = false;
    setLoading(true);
    setErrorState('none');

    const runLookup = async (): Promise<ResolvedCityLocation[]> => {
      const nextCache: LocationCacheMap = { ...cached };
      let quotaHit = false;

      // Batch in pairs with a short pause to prevent burst 429 rate-limits
      // on fresh live-link visitors while progressively displaying pins.
      const batchSize = 2;
      for (let i = 0; i < missingCities.length; i += batchSize) {
        if (quotaHit) break;
        const batch = missingCities.slice(i, i + batchSize);
        const results = await Promise.all(
          batch.map(async (city) => {
            try {
              const response = await placesLibrary.Place.searchByText({
                textQuery: `${city.name}, AR`,
                fields: ['displayName', 'location'],
                maxResultCount: 1,
                language: 'en-US',
                region: 'us',
              });
              const place = response.places?.[0];
              if (!place?.location) return null;
              return {
                name: city.name,
                placeId: place.id ?? city.name,
                lat: place.location.lat(),
                lng: place.location.lng(),
                cachedAt: Date.now(),
              } satisfies ResolvedCityLocation;
            } catch (err) {
              if (isQuotaError(err)) {
                quotaHit = true;
              }
              console.error(`Failed to resolve service area "${city.name}":`, err);
              return null;
            }
          })
        );

        let updated = false;
        for (const entry of results) {
          if (entry) {
            nextCache[entry.name] = entry;
            updated = true;
          }
        }
        if (updated) {
          writeLocationCache(nextCache);
          if (!cancelled) {
            const partial = SERVICE_CITIES.map((c) => nextCache[c.name]).filter(
              (entry): entry is ResolvedCityLocation => Boolean(entry)
            );
            setLocations(partial);
          }
        }

        if (i + batchSize < missingCities.length && !quotaHit) {
          await new Promise((resolve) => window.setTimeout(resolve, 120));
        }
      }

      const resolvedList = SERVICE_CITIES.map((c) => nextCache[c.name]).filter(
        (entry): entry is ResolvedCityLocation => Boolean(entry)
      );

      if (quotaHit) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        if (resolvedList.length === 0) {
          throw new Error('RESOURCE_EXHAUSTED');
        }
      }
      return resolvedList;
    };

    if (!inFlightRef.current || inFlightRef.current.key !== cityListKey) {
      inFlightRef.current = {
        key: cityListKey,
        promise: runLookup(),
      };
    }

    inFlightRef.current.promise
      .then((resolved) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = cityListKey;
        setLocations(resolved);
        if (resolved.length === 0) {
          setErrorState('failed');
        }
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = cityListKey;
        setErrorState(isQuotaError(err) ? 'quota' : 'failed');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [placesLibrary, cityListKey]);

  const coverage = useMemo(() => computeCoverageCircle(locations), [locations]);

  const handleResetView = useCallback(() => {
    onSelectCityPin(null);
    setFitSignal((prev) => prev + 1);
  }, [onSelectCityPin]);

  return (
    <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-[10px] overflow-hidden flex flex-col h-full">
      <div className="relative w-full h-[360px] sm:h-[420px] lg:h-auto lg:flex-1 lg:min-h-[440px] bg-[#E4E4E7]">
        {coverage ? (
          <ServiceAreaMapViewport
            locations={locations}
            coverage={coverage}
            selectedCityName={selectedCityName}
            onSelectCityPin={onSelectCityPin}
            onRequestQuoteForCity={onRequestQuoteForCity}
            fitSignal={fitSignal}
          />
        ) : loading ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 px-6 text-center bg-[#F4F4F5]">
            <div className="w-9 h-9 rounded-full border-2 border-[#D4D4D8] border-t-[#DC2626] animate-spin" />
            <p className="font-body text-[14px] text-[#52525B]">
              Loading Northwest Arkansas service map...
            </p>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 px-6 text-center bg-[#F4F4F5]">
            <MapPin className="w-7 h-7 text-[#DC2626]" aria-hidden="true" />
            <p className="font-body text-[15px] font-semibold text-[#111113]">
              {errorState === 'quota'
                ? 'Map temporarily unavailable'
                : 'Could not load the interactive map right now'}
            </p>
            <p className="font-body text-[13.5px] text-[#52525B] max-w-sm">
              We cover all {SERVICE_CITIES.length} cities across Benton &amp; Washington Counties.
              Pick a city from the list, view the area in Google Maps, or call dispatch.
            </p>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
              <a
                href={FALLBACK_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[7px] bg-[#141416] hover:bg-[#27272A] px-4 py-2 font-body text-[13.5px] font-medium text-white transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-[#DC2626] hover:text-[#B91C1C] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {BRAND.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="px-4 sm:px-5 py-3 border-t border-[#E4E4E7] bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 text-[13px] font-body text-[#52525B]">
          <span
            className="inline-block w-3 h-3 rounded-full border-2 border-[#DC2626] bg-[#DC2626]/15 shrink-0"
            aria-hidden="true"
          />
          <span>
            {coverage ? (
              <>
                <strong className="font-semibold text-[#111113] tabular-nums">
                  ~{coverage.radiusMiles}-mile radius
                </strong>{' '}
                across {locations.length} served cities
              </>
            ) : (
              'Northwest Arkansas service area'
            )}
          </span>
        </div>

        <button
          type="button"
          onClick={handleResetView}
          disabled={!coverage}
          className="inline-flex items-center gap-1.5 font-body text-[13px] font-medium text-[#3F3F46] hover:text-[#111113] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-default"
        >
          <LocateFixed className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset view</span>
        </button>
      </div>
    </div>
  );
}

export function ServiceAreasMap(props: ServiceAreasMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const hostRef = useRef<HTMLDivElement>(null);
  const [readyToPreload, setReadyToPreload] = useState(false);
  const [apiLoadFailed, setApiLoadFailed] = useState(false);

  // Preload Google Maps automatically right after landing once the main thread
  // is idle (or immediately when scrolling toward Service Areas) so the hero video
  // and first mobile swipe stay completely stutter-free while the map loads ahead of time.
  useEffect(() => {
    if (!apiKey || readyToPreload) return;
    let cancelled = false;
    const activate = () => {
      if (!cancelled) setReadyToPreload(true);
    };

    const idleWin = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | undefined;
    let timerId: number | undefined;

    if (typeof idleWin.requestIdleCallback === 'function') {
      idleId = idleWin.requestIdleCallback(activate, { timeout: 1200 });
    } else {
      timerId = window.setTimeout(activate, 700);
    }

    let observer: IntersectionObserver | undefined;
    const el = hostRef.current;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            activate();
            observer?.disconnect();
          }
        },
        { rootMargin: '900px 0px' }
      );
      observer.observe(el);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && typeof idleWin.cancelIdleCallback === 'function') {
        idleWin.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
      observer?.disconnect();
    };
  }, [apiKey, readyToPreload]);

  return (
    <div ref={hostRef} className="h-full">
      {!apiKey || apiLoadFailed ? (
        <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-[10px] overflow-hidden flex flex-col h-full">
          <div className="w-full h-[360px] sm:h-[420px] lg:h-auto lg:flex-1 lg:min-h-[440px] bg-[#F4F4F5] flex flex-col items-center justify-center gap-3 px-6 text-center">
            <MapPin className="w-7 h-7 text-[#DC2626]" aria-hidden="true" />
            <p className="font-body text-[15px] font-semibold text-[#111113]">
              Northwest Arkansas Service Area
            </p>
            <p className="font-body text-[13.5px] text-[#52525B] max-w-sm">
              We serve all {SERVICE_CITIES.length} primary cities across Benton &amp; Washington
              Counties.
            </p>
            <a
              href={FALLBACK_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 rounded-[7px] bg-[#141416] hover:bg-[#27272A] px-4 py-2 font-body text-[13.5px] font-medium text-white transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="px-4 sm:px-5 py-3 border-t border-[#E4E4E7] bg-[#FFFFFF] flex items-center gap-2.5 text-[13px] font-body text-[#52525B]">
            <span
              className="inline-block w-3 h-3 rounded-full border-2 border-[#DC2626] bg-[#DC2626]/15 shrink-0"
              aria-hidden="true"
            />
            <span>Benton &amp; Washington Counties</span>
          </div>
        </div>
      ) : readyToPreload ? (
        <APIProvider
          apiKey={apiKey}
          libraries={['places', 'marker']}
          language="en"
          region="us"
          authReferrerPolicy="origin"
          onError={(err) => {
            console.error('Google Maps API failed to load:', err);
            setApiLoadFailed(true);
          }}
        >
          <InnerMapLoader {...props} />
        </APIProvider>
      ) : (
        <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-[10px] overflow-hidden flex flex-col h-full">
          <div className="w-full h-[360px] sm:h-[420px] lg:h-auto lg:flex-1 lg:min-h-[440px] bg-[#F4F4F5] flex flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="w-8 h-8 rounded-full border-2 border-[#D4D4D8] border-t-[#DC2626] animate-spin" />
            <p className="font-body text-[14px] text-[#52525B]">
              Loading Northwest Arkansas service map...
            </p>
          </div>
          <div className="px-4 sm:px-5 py-3 border-t border-[#E4E4E7] bg-[#FFFFFF] flex items-center gap-2.5 text-[13px] font-body text-[#52525B]">
            <span
              className="inline-block w-3 h-3 rounded-full border-2 border-[#DC2626] bg-[#DC2626]/15 shrink-0"
              aria-hidden="true"
            />
            <span>Benton &amp; Washington Counties</span>
          </div>
        </div>
      )}
    </div>
  );
}

