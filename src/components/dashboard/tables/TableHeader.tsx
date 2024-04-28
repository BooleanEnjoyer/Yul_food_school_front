
import React, { useState} from 'react';
import DatePicker from "react-datepicker";
import 'react-datepicker/dist/react-datepicker.css';

interface TableHeaderProps {
    onDateChange: (date: Date | null) => void;
    onClearFilters: () => void;
    onSearch: (searchTerm: string) => void;
}
const TableHeader = ({ onDateChange, onClearFilters, onSearch }: TableHeaderProps) => {
    const [selectedDate, setSelectedDate] =  useState<Date | null>(new Date());

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        onSearch(event.target.value); // Pass the search term to the parent component
    };


    const handleDateChange = (date: Date) => {
        setSelectedDate(date);
        onDateChange(date);
    };

    const clearFilters = () => {
        setSelectedDate(null); // Reset the date picker
        onClearFilters(); // Call the parent component's handler to clear filters
    };

    return (
        <div className="container-fluid">
            <div className="form-head mb-0 mt-3 d-flex justify-content-between">
                <div className="col-xl-4">
                    <div className="input-group">
                        <input type="text" className="form-control" placeholder="Search here..."   onChange={handleSearchChange}/>
                    </div>
                </div>
                <div className="d-flex">
                    <DatePicker
                        selected={selectedDate}
                        onChange={handleDateChange}
                        dateFormat="MMMM d, yyyy"
                        className="form-control"
                    />
                    <button className="btn btn-secondary ml-2" onClick={clearFilters}>Clear Filters</button>
                </div>
            </div>
        </div>
    );
}

export default TableHeader;
