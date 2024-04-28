"use client"

import {Autocomplete, DirectionsRenderer, GoogleMap, Marker, useJsApiLoader,} from '@react-google-maps/api';
import {useRef, useState} from 'react';

const center = {lat: 51.107883, lng: 17.038538};

const App: React.FC = () => {
    const {isLoaded} = useJsApiLoader({
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
        libraries: ['places'],
    });

    const [map, setMap] = useState<google.maps.Map | null>(null);
    const [directionsResponse, setDirectionsResponse] = useState<google.maps.DirectionsResult | null>(null);
    const [distance, setDistance] = useState<string>('');
    const [duration, setDuration] = useState<string>('');

    const originRef = useRef<HTMLInputElement>(null);
    const destinationRef = useRef<HTMLInputElement>(null);

    const [waypoints, setWaypoints] = useState<string[]>([]);
    const waypointRefs = useRef<HTMLInputElement[]>([]);

    if (!isLoaded) {
        return <div>Loading...</div>;
    }


    async function calculateRoute() {
        if (!originRef.current?.value || !destinationRef.current?.value) {
            return;
        }

        const waypointList = waypointRefs.current.filter(w => w && w.value).map(w => ({location: w.value, stopover: true}));
        const directionsService = new google.maps.DirectionsService();
        const results = await directionsService.route({
            origin: originRef.current.value,
            waypoints: waypointList,
            destination: destinationRef.current.value,
            travelMode: google.maps.TravelMode.DRIVING,
        });
        console.log(directionsResponse);

        setDirectionsResponse(results);
        console.log(results)
        let totalDistance = 0;
        let totalDuration = 0;
        results.routes[0].legs.forEach(leg => {
            totalDistance += leg.distance?.value || 0;
            totalDuration += leg.duration?.value || 0;
        });

        const hours = Math.floor(totalDuration / 3600);
        const minutes = Math.floor((totalDuration % 3600) / 60);

        const formattedDuration = hours > 0
            ? `${hours} h ${minutes} min`
            : `${minutes} min`;

        setDistance(`${(totalDistance / 1000).toFixed(2)} km`);
        setDuration(formattedDuration);
    }

    function clearRoute() {
        setDirectionsResponse(null);
        setDistance('');
        setDuration('');
        setWaypoints([]);
        if (originRef.current) originRef.current.value = '';
        if (destinationRef.current) destinationRef.current.value = '';
        window.location.reload();
    }

    return (
        <div className="d-flex flex-column align-items-center">
            <div className="position-absolute h-100 w-100">
                <GoogleMap
                    center={center}
                    zoom={15}
                    mapContainerStyle={{width: '100%', height: '100%'}}
                    options={{
                        zoomControl: false,
                        streetViewControl: false,
                        mapTypeControl: false,
                        fullscreenControl: false,
                    }}
                    onLoad={map => setMap(map)}

                >
                    <Marker position={center}/>
                    {directionsResponse && <DirectionsRenderer directions={directionsResponse}/>}
                </GoogleMap>
            </div>
            <div className="p-4 bg-white rounded shadow m-4" style={{minWidth: '300px', zIndex: 1}}>
                <div className="row">
                    <div className="col-12">
                        <div className="row">
                            <div className="col-lg-4 col-md-3 col-sm-6">
                                <Autocomplete>
                                    <input className="form-control" type="text" placeholder="Origin" ref={originRef}/>
                                </Autocomplete>
                            </div>
                            <div className="col-lg-4 col-md-3 col-sm-6">
                                <Autocomplete>
                                    <input className="form-control" type="text" placeholder="Destination"
                                           ref={destinationRef}/>
                                </Autocomplete>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12">
                                <div className="d-grid gap-2 d-md-flex">
                                    <button className="btn btn-primary me-2 p-2 p-md-1" type="button"
                                            onClick={calculateRoute}>
                                        Calculate Route
                                    </button>
                                    <button className="btn btn-secondary" type="button" onClick={clearRoute}>
                                        Clear
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className=" mt-4 justify-content-between">
                    <div className="row">

                        {waypoints.map((_, index) => (
                            <div className="col-12 col-md-4" key={index}>
                                <Autocomplete>
                                    <input className="form-control" type="text" placeholder={`Waypoint ${index + 1}`}
                                           ref={el => waypointRefs.current[index] = el as HTMLInputElement}/>
                                </Autocomplete>
                            </div>
                        ))}

                    </div>
                    <button className="btn btn-outline-info mt-3" type="button"
                            onClick={() => setWaypoints([...waypoints, ''])}>
                        Add Waypoint
                    </button>
                </div>
                <div className="d-flex mt-4 justify-content-between">
                    <div>Distance: {distance}</div>
                    <div>Duration: {duration}</div>
                    <button className="btn btn-outline-primary" type="button" onClick={() => {
                        map?.panTo(center);
                        map?.setZoom(15);
                    }}>
                        Center Map
                    </button>
                </div>
            </div>
        </div>
    );
};

export default App;
