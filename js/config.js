// Configuration file for Earth Mining Analyzer
// Note: For client-side apps, we use a config file instead of .env
// In production, use environment variables or a secure backend

const CONFIG = {
    // API Keys - Load from config.env.js (gitignored)
    // The config.env.js file is loaded before this file
    // IMPORTANT: Create js/config.env.js with your API key (see config.env.js.example)
    GEMINI_API_KEY: (typeof ENV_CONFIG !== 'undefined' && ENV_CONFIG && ENV_CONFIG.GEMINI_API_KEY) 
        ? ENV_CONFIG.GEMINI_API_KEY 
        : null, // No fallback - must be set in config.env.js
    
    // Gemini API Models (in order of preference)
    GEMINI_MODELS: [
        'gemini-2.5-flash',
        'gemini-2.5-pro-latest',
        'gemini-1.5-flash',
        'gemini-pro' // v1 API fallback
    ],
    
    // Map Configuration
    MAP_CONFIG: {
        center: [20, 0],
        zoom: 2,
        minZoom: 2,
        maxZoom: 19
    },
    
    // Tile Layer Configuration
    TILE_LAYER: {
        url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        attribution: '© OpenStreetMap contributors © CARTO',
        subdomains: 'abcd',
        maxZoom: 19
    },
    
    // Geocoding API
    GEOCODING_API: 'https://api.bigdatacloud.net/data/reverse-geocode-client',
    
    // Gemini API Configuration
    GEMINI_CONFIG: {
        temperature: 0.7,
        maxOutputTokens: 2048,
        responseMimeType: 'application/json'
    }
};
