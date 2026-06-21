const axios = require('axios');
const captainModel = require('../models/captain');
const getCoordinates = async ({ address }) => {
  try {
      const encodedAddress = encodeURIComponent(address);
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodedAddress}`;
  
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'rapido-backend/1.0.0 (contact: cpj7676@gmail.com)'
        }
      });
  
      const data = response.data; 
  
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error('No coordinates found for this address');
      }
  
      const { lat, lon } = data[0];
      console.log('Coordinates:', lat, lon);
      return {
        latitude: parseFloat(lat),
        longitude: parseFloat(lon)
      };
    } catch (error) {
      console.error('Error fetching coordinates:', error.message, error.response?.data || '');
      throw new Error('Failed to fetch coordinates');
  }
};


const getDistanceTime = async ({ pickup, destination }) => {
    if (!pickup || !destination) {
        throw new Error('Both pickup and destination are required');
    }

    const pickupCoords = await getCoordinates({ address: pickup });
    const destCoords = await getCoordinates({ address: destination });

    try {
        const url = `http://router.project-osrm.org/route/v1/driving/${pickupCoords.longitude},${pickupCoords.latitude};${destCoords.longitude},${destCoords.latitude}?overview=false`;

        const response = await axios.get(url, {
          headers: {
            'User-Agent': 'rapido-backend/1.0.0 (contact: cpj7676@gmail.com)'
          },
          timeout: 30000
        });
        const { code, routes, message } = response.data || {};

        if (code !== 'Ok' || !routes || routes.length === 0) {
            throw new Error(`Unable to fetch route information${message ? `: ${message}` : ''}`);
        }

        const { distance, duration } = routes[0]; 

        return {
            distance: distance, 
            duration: Math.ceil(duration), 
            pickup: pickupCoords,
            destination: destCoords
        };

    } catch (err) {
        console.warn(`OSRM request failed: ${err.message}. Falling back to Haversine distance.`);

        function haversineDistance(coords1, coords2) {
            function toRad(x) {
                return x * Math.PI / 180;
            }

            const lat1 = coords1.latitude;
            const lon1 = coords1.longitude;
            const lat2 = coords2.latitude;
            const lon2 = coords2.longitude;

            const R = 6371; 
            const dLat = toRad(lat2 - lat1);
            const dLon = toRad(lon2 - lon1);
            const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
                Math.sin(dLon / 2) * Math.sin(dLon / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            return R * c;
        }

        const distanceInKm = haversineDistance(pickupCoords, destCoords);
        const distanceInMeters = distanceInKm * 1000;

        const averageSpeedKmh = 40;
        const durationInHours = distanceInKm / averageSpeedKmh;
        const durationInSeconds = Math.ceil(durationInHours * 3600);

        return {
            distance: distanceInMeters,
            duration: durationInSeconds,
            pickup: pickupCoords,
            destination: destCoords,
            isEstimate: true
        };
    }
};

const getSuggestions = async (input) => {
     if (!input) {
        throw new Error('Query is required');
    }

    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(input)}&addressdetails=1&limit=5`;

    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'rapido-backend/1.0.0 (contact: cpj7676@gmail.com)'
            }
        });

        const data = response.data;

        if (!Array.isArray(data) || data.length === 0) {
            return [];
        }

        return data.map(item => ({
            display_name: item.display_name,
            latitude: parseFloat(item.lat),
            longitude: parseFloat(item.lon)
        }));

    } catch (err) {
        console.error('Error fetching suggestions:', err.message, err.response?.data || '');
        throw new Error('Failed to fetch suggestions');
    }
};


const getCaptainsInTheRadius = async (lat, lng, radius) => {
    const captains = await captainModel.find({ socketId: { $ne: null } });
    return captains;
};


module.exports = { 
  getCoordinates,
  getDistanceTime,
  getSuggestions,
  getCaptainsInTheRadius
};
