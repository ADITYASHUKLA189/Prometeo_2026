const Incident = require('../models/Incident');

// Haversine formula to calculate distance in meters
const getDistanceFromLatLonInMeters = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3; // Radius of the earth in meters
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in meters
};

const deg2rad = (deg) => {
    return deg * (Math.PI / 180);
};

/**
 * Checks if a similar incident exists within 100 meters and 10 minutes.
 * @param {string} type - Incident type
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {Promise<boolean|object>} - Returns the duplicate incident if found, false otherwise
 */
const checkDuplicate = async (type, lat, lng) => {
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);

    // Find incidents of same type created in last 10 minutes
    const candidates = await Incident.find({
        type,
        createdAt: { $gte: tenMinutesAgo }
    });

    for (const startIncident of candidates) {
        const distance = getDistanceFromLatLonInMeters(
            lat,
            lng,
            startIncident.location.lat,
            startIncident.location.lng
        );

        if (distance <= 100) {
            return startIncident; // Return the actual duplicate incident
        }
    }

    return false;
};

module.exports = checkDuplicate;
