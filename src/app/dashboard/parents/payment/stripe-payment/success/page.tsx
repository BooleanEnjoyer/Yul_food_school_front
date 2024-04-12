"use client"
import React, {useEffect} from "react";
import {useRouter} from "next/navigation";

export default function Offers() {
    const router = useRouter();

  const goToOffers = () =>{
      router.push("/dashboard/parents/offers")
  }


    return (
        <div className="d-flex justify-content-center align-items-center">
            <div className="card text-center">
                <div className="card-body">
                    <div className="card-title fs-92 text-green">
                        <i className="fi fi-ss-check-circle text-green"></i>
                    </div>
                    <h6 className="card-subtitle mb-2 fs-35 text-muted">Payment Successful</h6>
                    <p className="card-text fs-20">We have received your payment and are processing your order.</p>
                    <button type="button" className="btn light btn-success" onClick={goToOffers}>Place a New Order</button>
                </div>
            </div>
        </div>
    );
}
