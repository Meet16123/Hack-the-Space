// API Module - Handles all external API calls

/**
 * Get location name from coordinates using reverse geocoding
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<string>} Location name
 */
async function getLocationName(lat, lon) {
    try {
        const response = await fetch(
            `${CONFIG.GEOCODING_API}?latitude=${lat}&longitude=${lon}&localityLanguage=en`
        );
        const data = await response.json();
        
        // Build location name from available data
        let locationParts = [];
        if (data.locality) locationParts.push(data.locality);
        if (data.principalSubdivision) locationParts.push(data.principalSubdivision);
        if (data.countryName) locationParts.push(data.countryName);
        
        const locationName = locationParts.length > 0 
            ? locationParts.join(', ') 
            : `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
        
        console.log('Location name:', locationName);
        return locationName;
    } catch (error) {
        console.error('Geocoding error:', error);
        return `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
    }
}

/**
 * Call Gemini API for AI analysis
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {string} locationName - Location name
 * @param {Array<string>} minerals - Array of mineral names
 * @returns {Promise<Object>} AI-generated report
 */
async function callGeminiAPI(lat, lon, locationName, minerals) {
    const apiKey = CONFIG.GEMINI_API_KEY;
    
    // Check if API key is missing or invalid
    if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY' || apiKey === null) {
        console.warn('Gemini API key not found. Using mock data. Please create js/config.env.js with your API key.');
        return generateMockReport(lat, lon, locationName, minerals);
    }
    
    const prompt = `You are an expert Geospatial Analyst. Analyze this mining location:

Location: ${locationName} (Latitude ${lat.toFixed(4)}, Longitude ${lon.toFixed(4)})
Potential Minerals: ${minerals.join(', ')}

Provide a proactive environmental risk assessment in JSON format:
{
  "locationName": "${locationName}",
  "coordinates": "${lat.toFixed(4)}, ${lon.toFixed(4)}",
  "minerals": [${minerals.map(m => `"${m}"`).join(', ')}],
  "riskLevel": 1-10,
  "riskCategory": "Extreme|High|Medium|Low",
  "environmentalRisks": {
    "waterContamination": {"level": "Extreme|High|Medium|Low", "details": "..."},
    "ecosystemDisruption": {"level": "Extreme|High|Medium|Low", "details": "..."},
    "airQuality": {"level": "Extreme|High|Medium|Low", "details": "..."},
    "biodiversityLoss": {"level": "Extreme|High|Medium|Low", "details": "..."}
  },
  "recommendations": ["...", "..."],
  "miningFeasibility": "Feasible|Conditional|Not Recommended"
}`;

    const requestBody = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: CONFIG.GEMINI_CONFIG
    };

    // Try each model in order
    for (let i = 0; i < CONFIG.GEMINI_MODELS.length; i++) {
        const model = CONFIG.GEMINI_MODELS[i];
        
        try {
            let endpoint;
            if (model === 'gemini-pro') {
                // Use v1 API for gemini-pro
                endpoint = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${apiKey}`;
            } else {
                // Use v1beta API for other models
                endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
            }
            
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody)
            });

            if (response.ok) {
                const data = await response.json();
                const text = data.candidates[0].content.parts[0].text;
                let cleanText = text.trim();
                
                // Remove markdown code blocks if present
                if (cleanText.startsWith('```json')) {
                    cleanText = cleanText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
                } else if (cleanText.startsWith('```')) {
                    cleanText = cleanText.replace(/```\n?/g, '');
                }
                
                console.log(`✅ Successfully used model: ${model}`);
                return JSON.parse(cleanText);
            } else {
                console.log(`Model ${model} failed, trying next...`);
                continue;
            }
        } catch (error) {
            console.error(`Error with model ${model}:`, error);
            continue;
        }
    }
    
    // If all models fail, return mock data
    console.warn('All Gemini models failed, using mock data');
    return generateMockReport(lat, lon, locationName, minerals);
}
