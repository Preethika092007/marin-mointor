import { useState, useEffect } from 'react';

// Center: [13.00, 80.40] (Bay of Bengal off Chennai coast, in the ocean)
const BASE_LAT = 13.00;
const BASE_LON = 80.40;

export const useBoatPosition = () => {
    const [position, setPosition] = useState({
        lat: BASE_LAT,
        lng: BASE_LON,
        speed: 12,
        heading: 245
    });

    useEffect(() => {
        const updatePosition = () => {
            // GPS simulates realistic drift: lat 12.97±0.02, lon 77.59±0.02
            const latDrift = (Math.random() * 0.04) - 0.02;
            const lonDrift = (Math.random() * 0.04) - 0.02;

            const newLat = BASE_LAT + latDrift;
            const newLon = BASE_LON + lonDrift;

            // Random heading between 0 and 360
            const newHeading = Math.floor(Math.random() * 360);

            // Random speed between 8 and 18 knots
            const newSpeed = Math.floor(Math.random() * 10) + 8;

            setPosition({
                lat: Number(newLat.toFixed(5)),
                lng: Number(newLon.toFixed(5)),
                speed: newSpeed,
                heading: newHeading
            });
        };

        // 5s auto-updates via useEffect
        const interval = setInterval(updatePosition, 5000);
        return () => clearInterval(interval);
    }, []);

    return position;
};
