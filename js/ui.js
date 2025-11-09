// UI Module - Handles all UI updates and display

/**
 * Show loading state in info panel
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 */
function showLoadingState(lat, lon) {
    const panel = document.getElementById('info-panel');
    const content = document.getElementById('panel-content');
    
    panel.classList.add('active');
    content.innerHTML = `
        <div class="text-center py-8">
            <div class="loading-spinner"></div>
            <p class="text-gray-400 mt-4">Analyzing location...</p>
            <p class="text-sm text-gray-500 mt-2">Lat: ${lat.toFixed(4)}°, Lon: ${lon.toFixed(4)}°</p>
        </div>
    `;
}

/**
 * Show error state in info panel
 * @param {string} message - Error message
 */
function showErrorState(message = 'Error analyzing location. Please try again.') {
    const content = document.getElementById('panel-content');
    content.innerHTML = `
        <div class="text-center py-8 text-red-400">
            <p>${message}</p>
        </div>
    `;
}

/**
 * Display analysis results in info panel
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {string} locationName - Location name
 * @param {Array<string>} minerals - Array of mineral names
 * @param {Object} report - AI-generated report
 */
function displayResults(lat, lon, locationName, minerals, report) {
    const content = document.getElementById('panel-content');
    
    const riskNum = report.riskLevel || 5;
    const riskCategory = report.riskCategory || 'Medium';
    const riskClass = riskCategory.toLowerCase();
    
    // Generate risk assessment HTML
    const risks = Object.entries(report.environmentalRisks || {}).map(([key, value]) => {
        const level = value.level.toLowerCase();
        const formattedKey = key.replace(/([A-Z])/g, ' $1').trim();
        return `
            <div class="mb-3 p-3 bg-gray-800 rounded-lg fade-in">
                <div class="flex items-center justify-between mb-1">
                    <span class="text-sm font-semibold text-gray-300">${formattedKey}</span>
                    <span class="risk-badge risk-${level}">${value.level}</span>
                </div>
                <p class="text-xs text-gray-400">${value.details}</p>
            </div>
        `;
    }).join('');

    // Generate recommendations HTML
    const recommendations = (report.recommendations || []).map(rec => `
        <li class="text-sm text-gray-300 flex items-start">
            <span class="text-cyan-400 mr-2">•</span>
            <span>${rec}</span>
        </li>
    `).join('');

    // Determine feasibility color
    const feasibilityColor = report.miningFeasibility === 'Feasible' 
        ? 'green' 
        : report.miningFeasibility === 'Conditional' 
            ? 'yellow' 
            : 'red';
    
    // Determine risk color
    const riskColor = riskNum >= 8 ? 'red' : riskNum >= 5 ? 'yellow' : 'green';

    content.innerHTML = `
        <div class="fade-in">
            <div class="mb-6">
                <h2 class="text-2xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    ${report.locationName || locationName}
                </h2>
                <p class="text-sm text-gray-400">${report.coordinates || `${lat.toFixed(4)}°, ${lon.toFixed(4)}°`}</p>
            </div>
            
            <div class="mb-6">
                <h3 class="text-sm font-semibold text-gray-400 mb-2">DISCOVERED MINERALS</h3>
                <div>
                    ${minerals.map(m => `<span class="mineral-chip">${m}</span>`).join('')}
                </div>
            </div>
            
            <div class="mb-6 p-4 bg-gradient-to-r from-red-900/30 to-yellow-900/30 rounded-lg border border-red-500/30">
                <div class="flex items-center justify-between">
                    <span class="text-sm font-semibold text-gray-300">RISK LEVEL</span>
                    <span class="text-3xl font-bold text-${riskColor}-400">${riskNum}/10</span>
                </div>
                <div class="mt-2">
                    <span class="risk-badge risk-${riskClass}">${riskCategory} Risk</span>
                </div>
            </div>
            
            <div class="mb-6">
                <h3 class="text-sm font-semibold text-gray-400 mb-3">ENVIRONMENTAL RISKS</h3>
                ${risks}
            </div>
            
            <div class="mb-6">
                <h3 class="text-sm font-semibold text-gray-400 mb-3">RECOMMENDATIONS</h3>
                <ul class="space-y-2">
                    ${recommendations}
                </ul>
            </div>
            
            <div class="p-4 bg-cyan-900/20 border border-cyan-500/30 rounded-lg">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-semibold text-cyan-400">MINING FEASIBILITY</span>
                    <span class="px-3 py-1 rounded text-xs font-semibold bg-${feasibilityColor}-600">
                        ${report.miningFeasibility}
                    </span>
                </div>
            </div>
        </div>
    `;
}
