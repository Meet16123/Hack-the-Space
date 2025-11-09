// Mineral Data Generation Module

/**
 * Generate mineral deposits based on geographic location
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Array<string>} Array of mineral names
 */
function generateMineralData(lat, lon) {
    const mineralTypes = {
        'north': ['Gold', 'Diamond', 'Nickel', 'Copper', 'Zinc', 'Uranium'],
        'south': ['Copper', 'Silver', 'Lead', 'Zinc', 'Molybdenum', 'Lithium'],
        'tropical': ['Bauxite', 'Iron', 'Manganese', 'Titanium', 'Rare Earth Elements'],
        'arctic': ['Gold', 'Diamond', 'Nickel', 'Copper', 'Uranium', 'Platinum'],
        'asia': ['Coal', 'Iron', 'Copper', 'Gold', 'Rare Earth Elements', 'Lithium'],
        'india': ['Coal', 'Iron', 'Bauxite', 'Manganese', 'Copper', 'Gold']
    };
    
    // Determine region based on coordinates
    let region = 'north';
    if (lat > 60) {
        region = 'arctic';
    } else if (lat < -30) {
        region = 'south';
    } else if (Math.abs(lat) < 30) {
        if (lon > 60 && lon < 100) {
            region = 'asia';
        } else if (lon > 68 && lon < 97 && lat > 6 && lat < 37) {
            region = 'india';
        } else {
            region = 'tropical';
        }
    }
    
    const availableMinerals = mineralTypes[region] || mineralTypes['north'];
    const numDeposits = Math.floor(Math.random() * 3) + 1;
    
    const deposits = [];
    for (let i = 0; i < numDeposits; i++) {
        deposits.push(availableMinerals[Math.floor(Math.random() * availableMinerals.length)]);
    }
    
    return [...new Set(deposits)]; // Remove duplicates
}

/**
 * Generate mock report when API fails
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {string} locationName - Location name
 * @param {Array<string>} minerals - Array of mineral names
 * @returns {Object} Mock report object
 */
function generateMockReport(lat, lon, locationName, minerals) {
    const isHighRisk = minerals.some(m => ['Uranium', 'Rare Earth Elements', 'Lithium'].includes(m));
    
    return {
        locationName: locationName,
        coordinates: `${lat.toFixed(4)}, ${lon.toFixed(4)}`,
        minerals: minerals,
        riskLevel: isHighRisk ? 8 : 5,
        riskCategory: isHighRisk ? 'High' : 'Medium',
        environmentalRisks: {
            waterContamination: {
                level: isHighRisk ? 'Extreme' : 'High',
                details: `Mining ${minerals.join(' and ')} poses significant risk to local watersheds.`
            },
            ecosystemDisruption: {
                level: isHighRisk ? 'High' : 'Medium',
                details: 'Potential habitat destruction and ecosystem fragmentation.'
            },
            airQuality: {
                level: 'Medium',
                details: 'Dust emissions and processing facilities could impact air quality.'
            },
            biodiversityLoss: {
                level: isHighRisk ? 'High' : 'Medium',
                details: 'Local flora and fauna would be significantly impacted.'
            }
        },
        recommendations: [
            `Establish ${isHighRisk ? '10km' : '5km'} buffer zone around water sources`,
            'Conduct comprehensive baseline environmental study',
            'Implement closed-loop water systems',
            'Create wildlife corridors',
            'Plan for progressive reclamation'
        ],
        miningFeasibility: isHighRisk ? 'Conditional' : 'Feasible'
    };
}
