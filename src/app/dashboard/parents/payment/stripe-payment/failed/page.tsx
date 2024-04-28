"use client"
import React, {useEffect} from "react";
import {useRouter} from "next/navigation";

export default function Offers() {
    const router = useRouter();

  const goToOffers = () =>{
      router.push("/dashboard/parents/archive")
  }


    return (
        <div className="d-flex justify-content-center align-items-center">
            <div className="card text-center">
                <div className="card-body">
                    <div className="card-title fs-92 ">
                        <i className="fi fi-sr-cross-circle text-red"></i>
                    </div>
                    <h6 className="card-subtitle mb-2 fs-35 text-muted">Payment Unsuccessful</h6>
                    <p className="card-text fs-20">Unfortunately, your payment could not be processed. Please try again.</p>
                    <button type="button" className="btn light btn-danger" onClick={goToOffers}>Return to Payment Options</button>
                </div>
            </div>
        </div>
    );
}
