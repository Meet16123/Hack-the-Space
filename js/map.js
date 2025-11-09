// Map Module - Handles Leaflet map initialization and interactions

let map;
let clickMarker = null;

/**
 * Initialize Leaflet map
 */
function initMap() {
    try {
        // Create map with configuration
        map = L.map('map', {
            center: CONFIG.MAP_CONFIG.center,
            zoom: CONFIG.MAP_CONFIG.zoom,
            zoomControl: false, // Disable default zoom controls
            attributionControl: true,
            minZoom: CONFIG.MAP_CONFIG.minZoom,
            maxZoom: CONFIG.MAP_CONFIG.maxZoom
        });
        
        // Add dark tile layer
        L.tileLayer(CONFIG.TILE_LAYER.url, {
            attribution: CONFIG.TILE_LAYER.attribution,
            subdomains: CONFIG.TILE_LAYER.subdomains,
            maxZoom: CONFIG.TILE_LAYER.maxZoom
        }).addTo(map);
        
        // Invalidate size to ensure map renders properly
        setTimeout(() => {
            if (map) {
                map.invalidateSize();
            }
        }, 100);
        
        // Add click handler - Leaflet provides ACCURATE lat/lon directly!
        map.on('click', function(e) {
            const lat = e.latlng.lat;
            const lon = e.latlng.lng;
            
            console.log('=== Map Click ===');
            console.log('Latitude:', lat.toFixed(6));
            console.log('Longitude:', lon.toFixed(6));
            console.log('Location:', e.latlng);
            
            // Remove previous marker (if any)
            if (clickMarker) {
                map.removeLayer(clickMarker);
                clickMarker = null;
            }
            
            // Don't add a marker - just analyze the location
            // (User requested to remove the red dot)
            
            // Analyze location
            analyzeLocation(lat, lon);
        });
        
        console.log('Map initialized successfully');
    } catch (error) {
        console.error('Map initialization error:', error);
        alert('Error initializing map. Please check the console for details.');
    }
}
