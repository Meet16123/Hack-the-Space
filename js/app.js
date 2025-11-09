// Main Application Module - Coordinates all functionality

/**
 * Main function to analyze a location
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 */
async function analyzeLocation(lat, lon) {
    // Show loading state
    showLoadingState(lat, lon);
    
    try {
        // Get location name and generate minerals
        const locationName = await getLocationName(lat, lon);
        const minerals = generateMineralData(lat, lon);
        
        // Get AI analysis with complete data
        const aiReport = await callGeminiAPI(lat, lon, locationName, minerals);
        
        // Display results
        displayResults(lat, lon, locationName, minerals, aiReport);
    } catch (error) {
        console.error('Analysis error:', error);
        showErrorState('Error analyzing location. Please try again.');
    }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('Earth Mining Analyzer - Initializing...');
    initMap();
    console.log('Application ready!');
});
