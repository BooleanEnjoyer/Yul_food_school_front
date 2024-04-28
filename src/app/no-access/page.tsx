'use client'
import React from 'react';
import {useRouter} from "next/navigation";
const NoAccess = () => {
    const router = useRouter();

    const handleBackToHome = () => {
        router.push('/login'); // Redirects the user to the home page
    };


    return (
        <div className="authentication h-100">
            <div className="container h-100">
                <div className="row h-100 justify-content-center align-items-center">
                    <div className="col-lg-6 col-md-8 col-sm-12">
                        <div className="form-input-content text-center error-page">
                            <h1 className="error-text text-primary">403</h1>
                            <h4>Access Denied</h4>
                            <p>Sorry, we are under maintenance!</p>
                            <button className="btn btn-primary" onClick={handleBackToHome}>Back to Login</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NoAccess;
