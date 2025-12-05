import { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";
// removed getGeoDistribution import

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";

const MapComp = ({ countries = [] }) => {
  // console.log(countries);
  // normalize incoming country objects to the shape the map logic expects:
  // { country: 'fr', request_count: 12345, _id: '...' }
  const normalizedData = (countries || []).map((c) => {
    // support multiple field names you might have
    const code =
      (c.country_code && String(c.country_code)) ||
      (c.country && String(c.country)) ||
      (c.country?.toLowerCase && c.country.toLowerCase()) ||
      "";
    const requestCount =
      c.total_blocked_requests ?? c.request_count ?? c.total_requests ?? 0;

    return {
      country: String(code).toLowerCase(),
      request_count: Number(requestCount) || 0,
      _id: c._id || c._id?.$oid || `${code}-${Math.random()}`,
      raw: c,
    };
  });

  // sort descending by request_count
  const data = normalizedData.sort((a, b) => b.request_count - a.request_count);

  const [hoveredCountry, setHoveredCountry] = useState(null);

  // mapping from numeric geo.id to alpha2 (lowercase) — kept your mapping
  const numericIdToAlpha2 = {
    840: "us",
    124: "ca",
    484: "mx",
    76: "br",
    32: "ar",
    826: "gb",
    250: "fr",
    276: "de",
    724: "es",
    380: "it",
    620: "pt",
    616: "pl",
    643: "ru",
    792: "tr",
    804: "ua",
    752: "se",
    578: "no",
    156: "cn",
    356: "in",
    392: "jp",
    410: "kr",
    360: "id",
    764: "th",
    682: "sa",
    818: "eg",
    710: "za",
    36: "au",
    554: "nz",
    246: "fi",
    208: "dk",
    528: "nl",
    56: "be",
    756: "ch",
    40: "at",
    203: "cz",
    348: "hu",
    642: "ro",
    300: "gr",
    398: "kz",
    586: "pk",
    50: "bd",
    566: "ng",
    404: "ke",
    231: "et",
    834: "tz",
    800: "ug",
    704: "vn",
    608: "ph",
    458: "my",
    702: "sg",
  };

  const countryNames = {
    fr: "France",
    tr: "Turkey",
    ru: "Russia",
    gb: "United Kingdom",
    us: "United States",
    in: "India",
    de: "Germany",
    pt: "Portugal",
    pl: "Poland",
    cn: "China",
    es: "Spain",
    it: "Italy",
    br: "Brazil",
    au: "Australia",
    ca: "Canada",
    jp: "Japan",
    kr: "South Korea",
    mx: "Mexico",
    ar: "Argentina",
    za: "South Africa",
    eg: "Egypt",
    sa: "Saudi Arabia",
    id: "Indonesia",
    th: "Thailand",
    vn: "Vietnam",
    ph: "Philippines",
    my: "Malaysia",
    sg: "Singapore",
    nz: "New Zealand",
    se: "Sweden",
    no: "Norway",
    fi: "Finland",
    dk: "Denmark",
    nl: "Netherlands",
    be: "Belgium",
    ch: "Switzerland",
    at: "Austria",
    cz: "Czech Republic",
    hu: "Hungary",
    ro: "Romania",
    gr: "Greece",
    ua: "Ukraine",
    kz: "Kazakhstan",
  };

  const formatNumber = (num) => num.toLocaleString();

  // handle no data state
  if (!data || data.length === 0) {
    return (
      <div
        className="w-full flex items-center justify-center text-gray-500"
        style={{ height: "300px" }}
      >
        No geographic data available
      </div>
    );
  }

  const topCountries = data.slice(0, 5);
  const maxRequests = data.length
    ? Math.max(...data.map((d) => d.request_count))
    : 1;

  return (
    <div className="w-full max-w-8xl p-6 bg-white mx-auto">
      <div className="flex flex-col lg:flex-row items-start gap-4">
        <div
          className="flex-[4] relative"
          style={{ height: "400px", minWidth: "490px" }}
        >
          <ComposableMap
            projection="geoMercator"
            projectionConfig={{
              scale: 160,
              center: [40, 25],
            }}
            style={{ width: "100%", height: "100%" }}
          >
            <ZoomableGroup>
              <Geographies geography={geoUrl}>
                {({ geographies }) =>
                  geographies.map((geo) => {
                    // geo.id is numeric in this world-atlas JSON; map to alpha2
                    const alpha2Code = numericIdToAlpha2[geo.id];
                    const country = data.find(
                      (d) =>
                        d.country?.toLowerCase() === alpha2Code?.toLowerCase()
                    );
                    const intensity = country
                      ? country.request_count / maxRequests
                      : 0;
                    const fillColor =
                      intensity > 0.8
                        ? "#1e40af"
                        : intensity > 0.6
                        ? "#2563eb"
                        : intensity > 0.4
                        ? "#3b82f6"
                        : intensity > 0.2
                        ? "#60a5fa"
                        : "#e5e7eb";

                    return (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill={fillColor}
                        stroke="#ffffff"
                        strokeWidth={0.4}
                        style={{
                          default: { outline: "none" },
                          hover: {
                            fill: "#d1d5db",
                            outline: "none",
                            cursor: "pointer",
                          },
                          pressed: { outline: "none" },
                        }}
                        onMouseEnter={() =>
                          alpha2Code && setHoveredCountry(alpha2Code)
                        }
                        onMouseLeave={() => setHoveredCountry(null)}
                      />
                    );
                  })
                }
              </Geographies>
            </ZoomableGroup>
          </ComposableMap>

          {/* Tooltip */}
          {hoveredCountry && data.find((d) => d.country === hoveredCountry) && (
            <div className="absolute top-3 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1.5 rounded-md shadow-md border text-xs z-10">
              <div className="font-semibold">
                {countryNames[hoveredCountry] || hoveredCountry.toUpperCase()}
              </div>
              <div className="text-gray-600">
                {formatNumber(
                  data.find((d) => d.country === hoveredCountry).request_count
                )}{" "}
                requests
              </div>
            </div>
          )}
        </div>

        <div className="flex-[1] lg:min-w-[200px] space-y-3">
          {topCountries.map((country) => {
            const intensity = country.request_count / maxRequests;
            const bgColor =
              intensity > 0.8
                ? "#1e40af"
                : intensity > 0.6
                ? "#2563eb"
                : intensity > 0.4
                ? "#3b82f6"
                : intensity > 0.2
                ? "#60a5fa"
                : "#93c5fd";

            return (
              <div
                key={country._id}
                className="flex items-center gap-3 border-b border-gray-100 pb-2 last:border-none"
              >
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: bgColor }}
                />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm text-gray-900 leading-tight">
                    {formatNumber(country.request_count)} Bot Traffic
                  </div>
                  <div className="text-xs text-gray-500 leading-tight truncate">
                    {countryNames[country.country] ||
                      country.country.toUpperCase()}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MapComp;
