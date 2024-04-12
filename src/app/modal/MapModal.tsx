"use client";
import React, {useEffect, useState} from 'react';
import Modal from "./Modal";
import {DirectionsRenderer, GoogleMap, useJsApiLoader,} from '@react-google-maps/api';
import useMapModal from "@/app/hooks/useMapModal";
import {getCateringProfile} from "@/app/services/cateringService";

const MapModal = () => {
    const useMapModelStore = useMapModal();
    const [isLoading, setIsLoading] = useState(false);

    // Google Maps API loading
    const {isLoaded} = useJsApiLoader({
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
        libraries: ['places'],
    });

    // Map-related state
    const [map, setMap] = useState<google.maps.Map | null>(null);
    const [directionsResponse, setDirectionsResponse] = useState<google.maps.DirectionsResult | null>(null);
    const [distance, setDistance] = useState('');
    const [duration, setDuration] = useState('');

    const [origin, setOrigin ] = useState('Wrocław');
    const [destination, setDestination] = useState('');
    const [schoolName, setSchoolName] = useState('');

    const getAll = async () => {
        const id = localStorage.getItem('id');
        const token = localStorage.getItem('token');
        const schoolName = localStorage.getItem('schoolName');
        const destination = localStorage.getItem('address')

        if (id && token) {
            const response = await getCateringProfile(id, token);
            setOrigin(response.address)
        }

        if (schoolName){
            setSchoolName(schoolName);
        }

        if (destination){
            setDestination(destination);
        }
    }

    useEffect(() => {
            getAll()
            calculateRoute();
    }, [useMapModelStore.isOpen]);

    const calculateRoute = async () => {
        const directionsService = new google.maps.DirectionsService();

        const results = await directionsService.route({
            origin: origin,
            destination: destination,
            travelMode: google.maps.TravelMode.DRIVING,
        });

        setDirectionsResponse(results);

        let totalDistance = 0;
        let totalDuration = 0;
        results.routes[0].legs.forEach(leg => {
            totalDistance += leg.distance?.value || 0;
            totalDuration += leg.duration?.value || 0;
        });

        // Convert duration to hours and minutes
        const hours = Math.floor(totalDuration / 3600);
        const minutes = Math.floor((totalDuration % 3600) / 60);

        const formattedDuration = hours > 0
            ? `${hours} h ${minutes} min`
            : `${minutes} min`;

        setDistance(`${(totalDistance / 1000).toFixed(2)} km`);
        setDuration(formattedDuration);
    };


    // Calculate route when component mounts
    useEffect(() => {

    }, [isLoaded]);

    const bodyContent = (
        <div>
            <div className="card">
                <div className="card-body">
                    <div className="row mx-0">
                        <div className="iconbox mb-4">
                            <i className="fi fi-rr-home-location"></i>
                            <small>Your address</small>
                            <p> {origin}</p>
                        </div>
                        <div className="iconbox">
                            <i className="fi fi-rr-location-alt"></i>
                            <small>School {schoolName} address</small>
                            <p>{destination}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card">
                <div className="card-body">
                    <div className="profile-statistics">
                        <div className="text-center">
                            <div className="row mt-3">
                                <div className="col">
                                    <h3 className="m-b-0">{distance}</h3><span>Distance</span>
                                </div>
                                <div className="col">
                                    <h3 className="m-b-0">{duration}</h3><span>Duration</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/*<div className="card-body">*/}
                {/*    <div>*/}
                {/*        <div>Your address: {origin}</div>*/}
                {/*        <div>School {schoolName} address: {destination}</div>*/}
                {/*    </div>*/}
                {/*    <div>*/}
                {/*        <div>Distance: {distance}</div>*/}
                {/*        <div>Duration: {duration}</div>*/}
                {/*    </div>*/}
                {/*</div>*/}
            </div>
            {isLoaded ? (
                <GoogleMap
                    center={{lat: 51.107883, lng: 17.038538}} // Adjust center as needed
                    zoom={15}
                    mapContainerStyle={{width: '100%', height: '400px'}}
                    onLoad={map => setMap(map)}
                >
                    {directionsResponse && <DirectionsRenderer directions={directionsResponse}/>}
                </GoogleMap>
            ) : (
                <div>Loading...</div>
            )}
        </div>
    );

    return (
        <Modal
            disabled={isLoading}
            isOpen={useMapModelStore.isOpen}
            title="Route"
            actionLabel="Submit"
            onClose={useMapModelStore.onClose}
            onSubmit={useMapModelStore.onClose}
            body={bodyContent}
            secondaryAction={true}
            secondaryActionLabel="Cancel"
            size="xl"
            withoutSubmit={true}
        />
    );
};

export default MapModal;
