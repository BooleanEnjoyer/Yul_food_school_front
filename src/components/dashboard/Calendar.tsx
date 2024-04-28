import React, {useEffect} from "react";
import Fullcalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import {useRouter} from "next/navigation";
import * as bootstrap from 'bootstrap';

interface Event {
    title: string;
    date: string;
    status: string;
    id?: string; // Add other properties as needed
}

interface CalendarCompProps {
    events: Event[];
}

const CalendarComp: React.FC<CalendarCompProps> = ({events}) => {
    const router = useRouter();

    const redirectToOffers = () => {
        router.push('offers');
    };
    const handleDateClick = (arg: any) => {
        redirectToOffers();
    };

    const getColorBasedOnStatus = (status: string): string => {
        switch (status) {
            case 'PAID':
                return '#4CAF50'; // Green
            case 'ACCEPTED':
                return '#2196F3'; // Blue
            case 'RECEIVED':
                return '#9C27B0'; // Purple
            case 'NEW':
                return '#FFC107'; // Amber
            case 'CANCELED':
                return '#F44336'; // Red
            case 'IN_PREPARATION':
                return '#FF9800'; // Orange
            case 'READY_FOR_DELIVERY':
                return '#00BCD4'; // Cyan
            case 'IN_DELIVERY':
                return '#3F51B5'; // Indigo
            case 'REJECTED':
                return '#9E9E9E'; // Grey
            case 'RELEASED':
                return '#006400';
            default:
                return '#607D8B'; // Blue Grey for default
        }
    };

    const processedEvents = events.map(event => ({
        ...event,
        color: getColorBasedOnStatus(event.status),
        classNames: ['large-event'] // Add custom class for styling
    }));

    useEffect(() => {
        // if (typeof window !== 'undefined') {
        //     import('bootstrap').then((bootstrap) => {
        //         const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        //         tooltipTriggerList.forEach(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
        //     });
        // }

    }, []);


    return (
        <>
            <div className="mt-3">
                <div className="row">
                    {/* Legend items */}
                    {[
                        { color: '#FFC107', label: 'New', tooltip: 'Order has been made by the parent' },
                        { color: '#4CAF50', label: 'Paid', tooltip: 'Order has been paid and is awaiting catering acceptance' },
                        { color: '#2196F3', label: 'Accepted', tooltip: 'Order has been paid and accepted by catering' },
                        { color: '#FF9800', label: 'In Preparation' , tooltip: 'Meal is being prepared by catering'},
                        { color: '#00BCD4', label: 'Ready for Delivery', tooltip: 'Meal is ready and awaiting delivery' },
                        { color: '#3F51B5', label: 'In Delivery', tooltip: 'Meal is currently being delivered' },
                        { color: '#9C27B0', label: 'Received', tooltip: 'Meal has been delivered and accepted by the school' },
                        { color: '#F44336', label: 'Canceled', tooltip: 'Order was cancelled by the parent' },
                        { color: '#9E9E9E', label: 'Rejected', tooltip: 'Meal was rejected by the school due to quality issues or an order mistake' },
                        { color: '#006400', label: 'Released', tooltip: 'RELEASED' },
                        { color: '#607D8B', label: 'Other', tooltip: 'Special or undefined order status' },
                    ].map(status => (
                        <div key={status.label} className="col-auto mb-2">
                            <div className="d-flex align-items-center">
                                <span className="legend-color-box" style={{ backgroundColor: status.color }} data-bs-toggle="tooltip" title={status.tooltip}></span>
                                <span className="ms-2">{status.label}</span>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
            <div className="card">
                <div className="card-body">
                    <Fullcalendar
                        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                        initialView="dayGridMonth"
                        headerToolbar={{
                            start: "today prev,next",
                            center: "title",
                            end: "dayGridMonth",
                        }}
                        dateClick={handleDateClick}
                        height="90vh"
                        events={processedEvents}
                    />
                </div>

            </div>
        </>

    );
};

export default CalendarComp;
