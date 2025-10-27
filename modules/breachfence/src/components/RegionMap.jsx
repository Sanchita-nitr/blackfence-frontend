import { useEffect, useRef } from 'react';
import { Plus, Minus } from 'lucide-react';

function RegionMap() {
  const mapRef = useRef(null);
  const regions = [
    { name: 'Gujarat', lat: 23.0225, lng: 72.5714, severity: 'high', count: 3 },
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return '#ef4444';
      case 'high':
        return '#dc2626';
      case 'medium':
        return '#eab308';
      default:
        return '#f97316';
    }
  };

  useEffect(() => {
    let map;
    let google;

    const initializeMap = async () => {
      try {
        if (!window.google || !window.google.maps) {
          const script = document.createElement('script');
          script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyA-aK9N78YryM2q2w4KyQiHZEakHFx2I0w&libraries=marker&v=weekly`;
          script.async = true;
          script.defer = true;
          document.head.appendChild(script);

          await new Promise((resolve, reject) => {
            script.onload = () => {
              if (window.google && window.google.maps) {
                resolve();
              } else {
                reject(new Error('Google Maps API failed to load properly'));
              }
            };
            script.onerror = reject;
          });
        }

        google = window.google;

        if (!mapRef.current) return;

        // Initialize Google Map
        map = new google.maps.Map(mapRef.current, {
          center: { lat: 20.5937, lng: 78.9629 }, // Center of India
          zoom: 5,
          mapTypeId: 'roadmap',
          styles: [
            {
              featureType: 'administrative',
              elementType: 'geometry.stroke',
              stylers: [{ color: '#93C5FD' }, { lightness: 20 }],
            },
            {
              featureType: 'administrative.country',
              elementType: 'geometry.stroke',
              stylers: [{ color: '#93C5FD' }, { weight: 1.5 }],
            },
            {
              featureType: 'poi',
              elementType: 'labels',
              stylers: [{ visibility: 'off' }],
            },
            {
              featureType: 'landscape',
              elementType: 'geometry',
              stylers: [{ color: '#f8fafc' }],
            },
            {
              featureType: 'water',
              elementType: 'geometry',
              stylers: [{ color: '#e0f2fe' }],
            },
          ],
        });

        // Add markers for regions
        regions.forEach((region) => {
          const marker = new google.maps.Marker({
            position: { lat: region.lat, lng: region.lng },
            map: map,
            title: region.name,
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 12,
              fillColor: getSeverityColor(region.severity),
              fillOpacity: 0.8,
              strokeColor: '#ffffff',
              strokeWeight: 2,
            },
          });

          // Add click listener to show info window
          const infoWindow = new google.maps.InfoWindow({
            content: `
              <div style="min-width: 150px;">
                <div style="font-weight: bold; color: #dc2626; margin-bottom: 4px;">${region.name}</div>
                <div style="font-size: 12px; color: #6b7280;">Count: ${region.count}</div>
                <div style="font-size: 11px; color: #dc2626; margin-top: 4px;">Highly Compromised</div>
              </div>
            `,
          });

          marker.addListener('click', () => {
            infoWindow.open(map, marker);
          });

          // Add pulse animation
          const pulseAnimation = setInterval(() => {
            marker.setAnimation(google.maps.Animation.BOUNCE);
            setTimeout(() => {
              marker.setAnimation(null);
            }, 2000);
          }, 5000);
        });
      } catch (e) {
        console.error('Error loading Google Maps:', e);
      }
    };

    initializeMap();

    return () => {
      if (map) {
        google.maps.event.clearInstanceListeners(map);
      }
    };
  }, []);

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
      <h2 className="text-sm font-semibold text-gray-800 mb-4">Regions of compromised hosts</h2>
      
      <div className="relative w-full h-64 rounded border border-gray-200 overflow-hidden">
        <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
        
        {/* Zoom controls overlay */}
        <div className="absolute bottom-3 right-3 flex flex-col gap-1 z-10">
          <button className="w-7 h-7 bg-white border border-gray-300 rounded shadow-sm flex items-center justify-center hover:bg-gray-50">
            <Plus className="w-4 h-4 text-gray-600" />
          </button>
          <button className="w-7 h-7 bg-white border border-gray-300 rounded shadow-sm flex items-center justify-center hover:bg-gray-50">
            <Minus className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="mt-2 text-xs text-gray-500 text-center">
        * Requires Google Maps JavaScript API loaded with a valid API key and billing enabled
      </div>
    </div>
  );
}

export default RegionMap;